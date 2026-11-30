const express = require('express');
const router = express.Router();
const {
  getPublicBlogs,
  getBlogBySlug,
  getAllBlogsAdmin,
  createBlog,
  updateBlog,
  deleteBlog,
} = require('../controllers/blog.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');

// Public endpoints
router.get('/', getPublicBlogs);
router.get('/slug/:slug', getBlogBySlug);

// Admin endpoints
router.get('/admin/all', authenticateAdmin, getAllBlogsAdmin);
router.post('/', authenticateAdmin, createBlog);
router.put('/:id', authenticateAdmin, updateBlog);
router.delete('/:id', authenticateAdmin, deleteBlog);

module.exports = router;
