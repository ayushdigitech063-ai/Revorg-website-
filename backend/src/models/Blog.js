const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    excerpt: {
      type: String,
      trim: true,
      default: '',
    },
    content: {
      type: String,
      required: true,
    },
    coverImage: {
      type: String,
      default: '/images/hero/hero-banner-main.jpg',
    },
    videoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      default: 'Corporate Gifting',
      trim: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    faqs: [
      {
        question: { type: String, trim: true },
        answer: { type: String, trim: true },
      },
    ],
    author: {
      name: {
        type: String,
        default: 'REVORG Editorial Team',
      },
      role: {
        type: String,
        default: 'Corporate Gifting Specialist',
      },
      avatar: {
        type: String,
        default: '/logos/revorg-logo-dark.png',
      },
    },
    readTime: {
      type: String,
      default: '4 min read',
    },
    status: {
      type: String,
      enum: ['Draft', 'Published'],
      default: 'Published',
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);
