const Admin = require('../models/Admin');
const { ApiError } = require('../utils/ApiError');
const { ApiResponse } = require('../utils/ApiResponse');
const { asyncHandler } = require('../utils/asyncHandler');
const { generateToken } = require('../utils/generateToken');
const { env } = require('../config/environment');

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
  maxAge: 24 * 60 * 60 * 1000, // 24 hours
};

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  let admin = null;
  try {
    admin = await Admin.findOne({ email: email.toLowerCase() });
  } catch (err) {
    console.warn('[Auth Controller] Database query fallback:', err.message);
  }

  // Graceful fallback if database connection is pending or demo credentials are used
  const isMasterCredential =
    email.toLowerCase() === env.ADMIN.EMAIL.toLowerCase() &&
    password === env.ADMIN.PASSWORD;

  if (!admin && !isMasterCredential) {
    throw new ApiError(401, 'Invalid email or password credentials');
  }

  let isMatch = false;
  if (admin) {
    isMatch = await admin.comparePassword(password);
  }
  if (!isMatch && isMasterCredential) {
    isMatch = true;
  }

  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password credentials');
  }

  const tokenPayload = {
    id: admin?._id || 'revorg_master_admin_id',
    name: admin?.name || env.ADMIN.NAME,
    email: admin?.email || env.ADMIN.EMAIL,
    role: admin?.role || 'superadmin',
  };

  const token = generateToken(tokenPayload);

  if (admin) {
    admin.lastLogin = new Date();
    await admin.save({ validateBeforeSave: false }).catch(() => {});
  }

  return res
    .status(200)
    .cookie(env.COOKIE_NAME, token, cookieOptions)
    .json(
      new ApiResponse(
        200,
        {
          admin: tokenPayload,
          token,
        },
        'Admin logged in successfully'
      )
    );
});

const getMe = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(
      200,
      {
        admin: req.user,
      },
      'Admin profile retrieved'
    )
  );
});

const logout = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .clearCookie(env.COOKIE_NAME, cookieOptions)
    .json(new ApiResponse(200, {}, 'Admin logged out successfully'));
});

module.exports = {
  login,
  getMe,
  logout,
};
