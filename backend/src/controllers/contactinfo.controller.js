const ContactInfo = require('../models/ContactInfo');
const { ApiResponse } = require('../utils/ApiResponse');
const { asyncHandler } = require('../utils/asyncHandler');

// @desc    Get Contact Page dynamic content
// @route   GET /api/contact-info/public
// @access  Public
const getPublicContactInfo = asyncHandler(async (req, res) => {
  const content = await ContactInfo.getOrCreateDefault();
  res.status(200).json(new ApiResponse(200, content, 'Contact content retrieved'));
});

// @desc    Get Contact Page content for admin
// @route   GET /api/contact-info
// @access  Private/Admin
const getAdminContactInfo = asyncHandler(async (req, res) => {
  const content = await ContactInfo.getOrCreateDefault();
  res.status(200).json(new ApiResponse(200, content, 'Contact content retrieved for admin'));
});

// @desc    Update Contact Page content
// @route   PUT /api/contact-info
// @access  Private/Admin
const updateContactInfo = asyncHandler(async (req, res) => {
  const updateData = req.body;
  let content = await ContactInfo.findOne();

  if (!content) {
    content = await ContactInfo.create(updateData);
  } else {
    if (updateData.hero) {
      content.hero = { ...content.hero.toObject(), ...updateData.hero };
    }
    if (updateData.contactInfo) {
      content.contactInfo = {
        ...content.contactInfo.toObject(),
        ...updateData.contactInfo,
      };
    }
    if (updateData.formSection) {
      content.formSection = {
        ...content.formSection.toObject(),
        ...updateData.formSection,
      };
    }
    await content.save();
  }

  res.status(200).json(new ApiResponse(200, content, 'Contact content updated successfully'));
});

module.exports = {
  getPublicContactInfo,
  getAdminContactInfo,
  updateContactInfo,
};
