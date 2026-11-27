const multer = require('multer');
const express = require('express');
const router = express.Router();
const { uploadOnCloudinary } = require('../services/cloudinary.service');
const { authenticateAdmin } = require('../middlewares/auth.middleware');
const { ApiResponse } = require('../utils/ApiResponse');
const { ApiError } = require('../utils/ApiError');

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB to allow videos
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/') && !file.mimetype.startsWith('video/')) {
      return cb(new ApiError(400, 'Only image and video files are allowed'), false);
    }
    cb(null, true);
  }
});

router.post('/', authenticateAdmin, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      throw new ApiError(400, 'Please upload a file');
    }
    const result = await uploadOnCloudinary(req.file.buffer, req.file.originalname);
    return res.status(200).json(new ApiResponse(200, result, 'File uploaded successfully'));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
