const axios = require('axios');
const FormData = require('form-data');
const logger = require('../utils/logger');
const AppError = require('../utils/AppError');

/**
 * IMPORTANT — n8n workflow shape, read before deploying:
 *
 * Your current workflow is:
 *   On form submission -> Extract from File -> Basic LLM Chain -> Send a message (Gmail)
 *
 * That workflow ONLY emails the report — it never returns the generated
 * content over HTTP. For this app to show the report in the UI (report page,
 * history, etc.) rather than just "check your inbox", the n8n workflow needs
 * ONE more node after "Basic LLM Chain":
 *
 *   Add an "HTTP Request" node (in parallel with, or after, "Send a message")
 *   that POSTs the LLM output as JSON to:
 *       POST {API_BASE_URL}/api/reports/n8n-callback
 *       Header: x-n8n-api-key: <N8N_API_KEY>
 *       Body:   { "reportId": "{{ $json.reportId }}", "report": <LLM JSON output> }
 *
 *   The "reportId" must be threaded through the workflow — pass it as a
 *   hidden field on the form (or as a query param if you switch the trigger
 *   to a Webhook node, which is the more reliable option long-term since
 *   Webhook nodes support real JSON responses via "Respond to Webhook").
 *
 * Until that node is added, this service still submits the form correctly
 * and the backend will keep the report in "processing" status — the frontend
 * polls /api/reports/:id and will simply show a "still generating, check your
 * email" state if no callback ever arrives. This is a graceful degradation,
 * not a silent failure.
 */

const FIELD_MAP = {
  name: 'Name',
  email: 'Email',
  targetRole: 'Target Role',
  targetCompany: 'Target Company',
  experience: 'Experience',
  skills: 'Skills',
  interviewType: 'Interview Type',
  reportId: 'Report ID', // add a hidden field with this label on the n8n form
};

const submitToN8nForm = async ({ input, resumeBuffer, resumeFileName, reportId }) => {
  const form = new FormData();

  form.append(FIELD_MAP.name, input.name);
  form.append(FIELD_MAP.email, input.email);
  form.append(FIELD_MAP.targetRole, input.targetRole);
  form.append(FIELD_MAP.targetCompany, input.targetCompany);
  form.append(FIELD_MAP.experience, input.experience);
  form.append(FIELD_MAP.skills, input.skills.join(', '));
  form.append(FIELD_MAP.interviewType, input.interviewType);
  form.append(FIELD_MAP.reportId, String(reportId));
  form.append('Resume', resumeBuffer, {
    filename: resumeFileName,
    contentType: 'application/pdf',
  });

  try {
    const response = await axios.post(process.env.N8N_FORM_URL, form, {
      headers: form.getHeaders(),
      timeout: 30000,
      maxContentLength: 10 * 1024 * 1024,
    });
    logger.info(`n8n form submitted for reportId=${reportId}, status=${response.status}`);
    return response.data;
  } catch (error) {
    logger.error(`n8n submission failed for reportId=${reportId}: ${error.message}`);
    throw new AppError(
      'Failed to submit to the report generation service. Please try again shortly.',
      502
    );
  }
};

module.exports = { submitToN8nForm, FIELD_MAP };
