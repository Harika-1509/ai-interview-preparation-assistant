const mongoose = require('mongoose');

/**
 * The report's `sections` field is intentionally a flexible Mixed map keyed by
 * section id (e.g. "atsScore", "roadmap30Day", "starAnswers"). n8n / the LLM
 * chain can return markdown strings, arrays, or nested objects per section —
 * the frontend's ReportRenderer interprets each by type. This avoids brittle
 * schema coupling to a prompt that will keep evolving.
 */
const reportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },

    // ---- Submission input ----
    input: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      targetRole: { type: String, required: true },
      targetCompany: { type: String, required: true },
      experience: { type: String, required: true }, // e.g. "Fresher", "0-1 yrs", "1-3 yrs"
      skills: [{ type: String }],
      interviewType: {
        type: String,
        enum: ['Technical', 'HR', 'Behavioral', 'Managerial', 'Full Loop'],
        required: true,
      },
      resumeUrl: { type: String, required: true },
      resumePublicId: { type: String },
      resumeFileName: { type: String },
    },

    // ---- Generation lifecycle ----
    status: {
      type: String,
      enum: ['queued', 'processing', 'completed', 'failed'],
      default: 'queued',
      index: true,
    },
    n8nExecutionId: { type: String },
    errorMessage: { type: String },
    requestedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },

    // ---- Generated report content ----
    overallReadinessScore: { type: Number, min: 0, max: 100 },
    atsScore: { type: Number, min: 0, max: 100 },

    sections: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: {},
    },

    // Raw payload as returned by the n8n workflow, kept for debugging / re-render
    rawResponse: { type: mongoose.Schema.Types.Mixed },

    isFavorite: { type: Boolean, default: false },
    title: { type: String }, // e.g. "Backend Engineer @ Google — Jul 15"
  },
  { timestamps: true }
);

reportSchema.index({ user: 1, createdAt: -1 });

reportSchema.pre('save', function setTitle(next) {
  if (!this.title) {
    this.title = `${this.input.targetRole} @ ${this.input.targetCompany}`;
  }
  next();
});

module.exports = mongoose.model('Report', reportSchema);
