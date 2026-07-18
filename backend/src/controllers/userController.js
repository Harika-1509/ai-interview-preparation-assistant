const User = require('../models/User');
const Report = require('../models/Report');
const asyncHandler = require('../utils/asyncHandler');

const updateMe = asyncHandler(async (req, res) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, updates, {
    new: true,
    runValidators: true,
  });
  res.status(200).json({ status: 'success', data: { user: user.toSafeObject() } });
});

const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalReports, completedReports, latestReport, avgScoreAgg] = await Promise.all([
    Report.countDocuments({ user: req.user.id }),
    Report.countDocuments({ user: req.user.id, status: 'completed' }),
    Report.findOne({ user: req.user.id }).sort({ createdAt: -1 }),
    Report.aggregate([
      { $match: { user: req.user._id, status: 'completed' } },
      { $group: { _id: null, avgAts: { $avg: '$atsScore' }, avgReadiness: { $avg: '$overallReadinessScore' } } },
    ]),
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      totalReports,
      completedReports,
      latestReport,
      avgAtsScore: Math.round(avgScoreAgg[0]?.avgAts || 0),
      avgReadinessScore: Math.round(avgScoreAgg[0]?.avgReadiness || 0),
    },
  });
});

module.exports = { updateMe, getDashboardStats };
