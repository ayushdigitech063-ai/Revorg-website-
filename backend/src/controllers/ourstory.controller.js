const OurStory = require('../models/OurStory');
const { ApiResponse } = require('../utils/ApiResponse');
const { asyncHandler } = require('../utils/asyncHandler');

// @desc    Get Our Story dynamic content
// @route   GET /api/our-story/public
// @access  Public
const getPublicOurStory = asyncHandler(async (req, res) => {
  const content = await OurStory.getOrCreateDefault();
  res.status(200).json(new ApiResponse(200, content, 'Our Story content retrieved'));
});

// @desc    Get Our Story content for admin
// @route   GET /api/our-story
// @access  Private/Admin
const getAdminOurStory = asyncHandler(async (req, res) => {
  const content = await OurStory.getOrCreateDefault();
  res.status(200).json(new ApiResponse(200, content, 'Our Story content retrieved for admin'));
});

// @desc    Update Our Story content
// @route   PUT /api/our-story
// @access  Private/Admin
const updateOurStory = asyncHandler(async (req, res) => {
  const updateData = req.body;
  let content = await OurStory.findOne();

  if (!content) {
    content = await OurStory.create(updateData);
  } else {
    if (updateData.hero) {
      content.hero = {
        ...content.hero.toObject(),
        ...updateData.hero,
        trustPills: updateData.hero.trustPills || content.hero.trustPills,
      };
    }
    if (updateData.mission) {
      content.mission = {
        ...content.mission.toObject(),
        ...updateData.mission,
        paragraphs: updateData.mission.paragraphs || content.mission.paragraphs,
        stats: updateData.mission.stats || content.mission.stats,
      };
    }
    if (updateData.milestonesSection) {
      content.milestonesSection = {
        ...content.milestonesSection.toObject(),
        ...updateData.milestonesSection,
        milestones:
          updateData.milestonesSection.milestones ||
          content.milestonesSection.milestones,
      };
    }
    if (updateData.founder) {
      content.founder = {
        ...content.founder.toObject(),
        ...updateData.founder,
        bioParagraphs:
          updateData.founder.bioParagraphs || content.founder.bioParagraphs,
      };
    }
    if (updateData.ctaSection) {
      content.ctaSection = {
        ...content.ctaSection.toObject(),
        ...updateData.ctaSection,
      };
    }
    await content.save();
  }

  res.status(200).json(new ApiResponse(200, content, 'Our Story updated successfully'));
});

module.exports = {
  getPublicOurStory,
  getAdminOurStory,
  updateOurStory,
};
