const express = require('express');
const router = express.Router();
const {
  getQuotes,
  getCustomers,
  getTestimonials,
  createTestimonial,
  deleteTestimonial,
  getBrands,
  createBrand,
  deleteBrand,
  getSubscribers,
  subscribeNewsletter,
  getSettings,
  updateSettings,
} = require('../controllers/misc.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');

// Public routes
router.post('/newsletter/subscribe', subscribeNewsletter);
router.get('/public/testimonials', getTestimonials);
router.get('/public/brands', getBrands);

// Protected Admin routes
router.get('/quotes', authenticateAdmin, getQuotes);
router.get('/customers', authenticateAdmin, getCustomers);
router.get('/testimonials', authenticateAdmin, getTestimonials);
router.post('/testimonials', authenticateAdmin, createTestimonial);
router.delete('/testimonials/:id', authenticateAdmin, deleteTestimonial);

router.get('/brands', authenticateAdmin, getBrands);
router.post('/brands', authenticateAdmin, createBrand);
router.delete('/brands/:id', authenticateAdmin, deleteBrand);

router.get('/newsletter', authenticateAdmin, getSubscribers);
router.get('/settings', authenticateAdmin, getSettings);
router.put('/settings', authenticateAdmin, updateSettings);

module.exports = router;
