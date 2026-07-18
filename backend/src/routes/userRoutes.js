const express = require('express');
const { updateMe, getDashboardStats } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { validate, updateProfileSchema } = require('../validators/schemas');

const router = express.Router();

router.use(protect);
router.patch('/me', validate(updateProfileSchema), updateMe);
router.get('/dashboard-stats', getDashboardStats);

module.exports = router;
