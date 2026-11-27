const express = require('express');
const router = express.Router();
const { login, getMe, logout } = require('../controllers/auth.controller');
const { authenticateAdmin } = require('../middlewares/auth.middleware');
const { authLimiter } = require('../middlewares/rateLimit.middleware');
const { validate } = require('../middlewares/validate.middleware');
const { loginValidator } = require('../validators/auth.validator');

router.post('/login', authLimiter, validate(loginValidator), login);
router.post('/logout', authenticateAdmin, logout);
router.get('/me', authenticateAdmin, getMe);

module.exports = router;
