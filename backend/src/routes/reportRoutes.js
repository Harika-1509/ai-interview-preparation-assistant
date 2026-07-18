const express = require('express');
const {
  createReport,
  receiveN8nCallback,
  getReports,
  getReportById,
  toggleFavorite,
  deleteReport,
} = require('../controllers/reportController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { validate, reportSubmissionSchema } = require('../validators/schemas');

const router = express.Router();

// Called by the n8n workflow itself — protected by shared API key, not JWT.
router.post('/n8n-callback', receiveN8nCallback);

router.use(protect);

router.post('/', upload.single('resume'), validate(reportSubmissionSchema), createReport);
router.get('/', getReports);
router.get('/:id', getReportById);
router.patch('/:id/favorite', toggleFavorite);
router.delete('/:id', deleteReport);

module.exports = router;
