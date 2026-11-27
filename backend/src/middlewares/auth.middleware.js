const { ApiError } = require('../utils/ApiError');
const { verifyToken } = require('../utils/generateToken');
const { env } = require('../config/environment');

const authenticateAdmin = async (req, res, next) => {
  try {
    const token =
      req.cookies?.[env.COOKIE_NAME] ||
      req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      throw new ApiError(401, 'Unauthorized request: No active admin token found');
    }

    const decoded = verifyToken(token);
    if (!decoded || !decoded.id) {
      throw new ApiError(401, 'Unauthorized request: Invalid or expired token');
    }

    req.user = decoded;
    next();
  } catch (error) {
    next(new ApiError(401, error?.message || 'Authentication failed'));
  }
};

module.exports = { authenticateAdmin };
