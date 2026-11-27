const express = require('express');
const router = express.Router();
const {
  getPublicHomePage,
  getAdminHomePage,
  updateHomePage,
} = require('../controllers/homepage.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');

// Public route for landing page
router.get('/public', getPublicHomePage);

// Admin routes
router.get('/', authenticateAdmin, getAdminHomePage);
router.put('/', authenticateAdmin, updateHomePage);

module.exports = router;
