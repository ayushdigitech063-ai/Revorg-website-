const express = require('express');
const router = express.Router();
const {
  getPublicOurStory,
  getAdminOurStory,
  updateOurStory,
} = require('../controllers/ourstory.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');

// Public route
router.get('/public', getPublicOurStory);

// Admin routes
router.get('/', authenticateAdmin, getAdminOurStory);
router.put('/', authenticateAdmin, updateOurStory);

module.exports = router;
