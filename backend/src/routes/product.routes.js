const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/product.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');
const {
  createProductValidator,
  updateProductValidator,
} = require('../validators/product.validator');

// Public route for storefront
router.get('/', getProducts);
router.get('/:id', getProductById);

// Protected routes for Admin
router.post('/', authenticateAdmin, validate(createProductValidator), createProduct);
router.put('/:id', authenticateAdmin, validate(updateProductValidator), updateProduct);
router.delete('/:id', authenticateAdmin, deleteProduct);

module.exports = router;
