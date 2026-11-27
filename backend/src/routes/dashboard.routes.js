const express = require('express');
const router = express.Router();
const { getStats, getAnalytics, getRecentActivity } = require('../controllers/dashboard.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');

router.get('/stats', authenticateAdmin, getStats);
router.get('/analytics', authenticateAdmin, getAnalytics);
router.get('/recent-activity', authenticateAdmin, getRecentActivity);

module.exports = router;
