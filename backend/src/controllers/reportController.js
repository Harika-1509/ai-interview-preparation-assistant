const mongoose = require('mongoose');
const Report = require('../models/Report');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const logger = require('../utils/logger');
const { uploadResumeBuffer, deleteResume } = require('../services/cloudinaryService');
const { submitToN8nForm } = require('../services/n8nService');

// POST /api/reports  (multipart/form-data: resume file + form fields)
const createReport = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('Please upload your resume (PDF or DOCX).', 400));
  }

  const { name, email, targetRole, targetCompany, experience, skills, interviewType } = req.body;

  // 1. Upload resume to Cloudinary
  const cloudinaryResult = await uploadResumeBuffer(req.file.buffer, req.file.originalname, req.user.id);

  // 2. Create the report record in "queued" state
  const report = await Report.create({
    user: req.user.id,
    input: {
      name,
      email,
      targetRole,
      targetCompany,
      experience,
      skills,
      interviewType,
      resumeUrl: cloudinaryResult.secure_url,
      resumePublicId: cloudinaryResult.public_id,
      resumeFileName: req.file.originalname,
    },
    status: 'processing',
  });

  // 3. Fire the submission to the n8n production form (do not block the response
  //    on n8n's full processing time — the workflow can take 30-90s for an LLM chain).
  submitToN8nForm({
    input: report.input,
    resumeBuffer: req.file.buffer,
    resumeFileName: req.file.originalname,
    reportId: report._id,
  }).catch(async (err) => {
    logger.error(`Background n8n submission failed for report ${report._id}: ${err.message}`);
    await Report.findByIdAndUpdate(report._id, {
      status: 'failed',
      errorMessage: 'Could not reach the report generation service.',
    });
  });

  res.status(202).json({
    status: 'success',
    message: 'Resume submitted. Your report is being generated.',
    data: { report },
  });
});

// POST /api/reports/n8n-callback  (called BY n8n workflow when generation completes)
const receiveN8nCallback = asyncHandler(async (req, res, next) => {
  const apiKey = req.headers['x-n8n-api-key'];
  if (!process.env.N8N_API_KEY || apiKey !== process.env.N8N_API_KEY) {
    return next(new AppError('Invalid callback credentials.', 401));
  }

  const { reportId, report: reportPayload } = req.body;
  if (!reportId || !mongoose.Types.ObjectId.isValid(reportId)) {
    return next(new AppError('Invalid or missing reportId.', 400));
  }

  const report = await Report.findById(reportId);
  if (!report) return next(new AppError('Report not found.', 404));

  report.status = 'completed';
  report.completedAt = new Date();
  report.rawResponse = reportPayload;
  report.atsScore = reportPayload?.atsScore ?? report.atsScore;
  report.overallReadinessScore = reportPayload?.overallReadinessScore ?? report.overallReadinessScore;

  if (reportPayload?.sections && typeof reportPayload.sections === 'object') {
    report.sections = new Map(Object.entries(reportPayload.sections));
  }

  await report.save();

  logger.info(`Report ${reportId} marked completed via n8n callback`);
  res.status(200).json({ status: 'success', message: 'Report updated.' });
});

// GET /api/reports  (history, paginated)
const getReports = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);
  const skip = (page - 1) * limit;

  const filter = { user: req.user.id };
  if (req.query.status) filter.status = req.query.status;

  const [reports, total] = await Promise.all([
    Report.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Report.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    data: { reports, page, totalPages: Math.ceil(total / limit), total },
  });
});

// GET /api/reports/:id
const getReportById = asyncHandler(async (req, res, next) => {
  const report = await Report.findOne({ _id: req.params.id, user: req.user.id });
  if (!report) return next(new AppError('Report not found.', 404));
  res.status(200).json({ status: 'success', data: { report } });
});

// PATCH /api/reports/:id/favorite
const toggleFavorite = asyncHandler(async (req, res, next) => {
  const report = await Report.findOne({ _id: req.params.id, user: req.user.id });
  if (!report) return next(new AppError('Report not found.', 404));
  report.isFavorite = !report.isFavorite;
  await report.save();
  res.status(200).json({ status: 'success', data: { report } });
});

// DELETE /api/reports/:id
const deleteReport = asyncHandler(async (req, res, next) => {
  const report = await Report.findOne({ _id: req.params.id, user: req.user.id });
  if (!report) return next(new AppError('Report not found.', 404));
  await deleteResume(report.input.resumePublicId);
  await report.deleteOne();
  res.status(204).json({ status: 'success', data: null });
});

module.exports = {
  createReport,
  receiveN8nCallback,
  getReports,
  getReportById,
  toggleFavorite,
  deleteReport,
};
