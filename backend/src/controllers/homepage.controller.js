const HomePage = require('../models/HomePage');
const { ApiResponse } = require('../utils/ApiResponse');
const { asyncHandler } = require('../utils/asyncHandler');

// @desc    Get homepage dynamic content
// @route   GET /api/homepage/public
// @access  Public
const getPublicHomePage = asyncHandler(async (req, res) => {
  const content = await HomePage.getOrCreateDefault();
  res.status(200).json(new ApiResponse(200, content, 'Homepage content retrieved'));
});

// @desc    Get homepage content for admin
// @route   GET /api/homepage
// @access  Private/Admin
const getAdminHomePage = asyncHandler(async (req, res) => {
  const content = await HomePage.getOrCreateDefault();
  res.status(200).json(new ApiResponse(200, content, 'Homepage content retrieved for admin'));
});

// @desc    Update homepage content
// @route   PUT /api/homepage
// @access  Private/Admin
const updateHomePage = asyncHandler(async (req, res) => {
  const updateData = req.body;
  let content = await HomePage.findOne();

  if (!content) {
    content = await HomePage.create(updateData);
  } else {
    // Merge updates cleanly
    if (updateData.hero) {
      content.hero = {
        ...content.hero.toObject(),
        ...updateData.hero,
        slides: updateData.hero.slides || content.hero.slides,
        slideImages: updateData.hero.slideImages || content.hero.slideImages,
      };
    }
    if (updateData.whyChooseUs) {
      content.whyChooseUs = {
        ...content.whyChooseUs.toObject(),
        ...updateData.whyChooseUs,
        features: updateData.whyChooseUs.features || content.whyChooseUs.features,
      };
    }
    if (updateData.howItWorks) {
      content.howItWorks = {
        ...content.howItWorks.toObject(),
        ...updateData.howItWorks,
        steps: updateData.howItWorks.steps || content.howItWorks.steps,
      };
    }
    if (updateData.faqs) {
      content.faqs = updateData.faqs;
    }
    if (updateData.ctaSection) {
      content.ctaSection = {
        ...content.ctaSection.toObject(),
        ...updateData.ctaSection,
        points: updateData.ctaSection.points || content.ctaSection.points,
      };
    }
    await content.save();
  }

  res.status(200).json(new ApiResponse(200, content, 'Homepage updated successfully'));
});

module.exports = {
  getPublicHomePage,
  getAdminHomePage,
  updateHomePage,
};
