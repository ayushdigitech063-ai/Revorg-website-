const express = require('express');
const router = express.Router();
const { getCategories, createCategory, updateCategory, deleteCategory } = require('../controllers/category.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');
const { categoryValidator } = require('../validators/category.validator');

router.get('/', getCategories);
router.post('/', authenticateAdmin, validate(categoryValidator), createCategory);
router.put('/:id', authenticateAdmin, validate(categoryValidator), updateCategory);
router.delete('/:id', authenticateAdmin, deleteCategory);

module.exports = router;
