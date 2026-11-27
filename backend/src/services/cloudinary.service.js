const cloudinary = require('../config/cloudinary');
const { env } = require('../config/environment');

const uploadOnCloudinary = async (fileBuffer, fileName = 'upload') => {
  return new Promise((resolve, reject) => {
    // If Cloudinary is not configured or in demo mode, provide standard fallbacks
    if (!env.CLOUDINARY.CLOUD_NAME || env.CLOUDINARY.CLOUD_NAME === 'demo_cloud') {
      return resolve({
        url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
        public_id: `revorg_demo_${Date.now()}`
      });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: env.CLOUDINARY.FOLDER,
        resource_type: 'auto',
      },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );

    uploadStream.end(fileBuffer);
  });
};

const deleteFromCloudinary = async (publicId) => {
  try {
    if (!publicId) return null;
    return await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('[Cloudinary Delete Error]:', error);
    return null;
  }
};

module.exports = { uploadOnCloudinary, deleteFromCloudinary };
