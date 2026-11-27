const express = require('express');
const router = express.Router();
const {
  getPublicContactInfo,
  getAdminContactInfo,
  updateContactInfo,
} = require('../controllers/contactinfo.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');

// Public route
router.get('/public', getPublicContactInfo);

// Admin routes
router.get('/', authenticateAdmin, getAdminContactInfo);
router.put('/', authenticateAdmin, updateContactInfo);

module.exports = router;
