const express = require('express');
const router = express.Router();
const { getCities, getCityBySlug, createCity, updateCitySeo, deleteCity } = require('../controllers/city.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');

// Public endpoints
router.get('/', getCities);
router.get('/:slug', getCityBySlug);

// Admin endpoints
router.post('/', authenticateAdmin, createCity);
router.put('/:id/seo', authenticateAdmin, updateCitySeo);
router.delete('/:id', authenticateAdmin, deleteCity);

module.exports = router;
