const express = require('express');
const router = express.Router();
const { getEnquiries, createEnquiry, updateEnquiryStatus } = require('../controllers/enquiry.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');
const { createEnquiryValidator } = require('../validators/enquiry.validator');

// Public route for quote/enquiry submission
router.post('/', validate(createEnquiryValidator), createEnquiry);

// Protected Admin routes
router.get('/', authenticateAdmin, getEnquiries);
router.patch('/:id/status', authenticateAdmin, updateEnquiryStatus);

module.exports = router;
