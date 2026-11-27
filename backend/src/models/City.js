const mongoose = require('mongoose');

const citySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    state: {
      type: String,
      default: 'Delhi NCR',
    },
    hubAreas: [
      {
        type: String,
      },
    ],
    deliveryDays: {
      type: String,
      default: '24–48 Hours Express Dispatch',
    },
    sampleAvailable: {
      type: Boolean,
      default: true,
    },
    tagline: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Active', 'Draft'],
      default: 'Active',
    },
    // Advanced SEO & Social Sharing Schema
    seo: {
      targetSubSlug: {
        type: String,
        default: '',
      },
      metaTitle: {
        type: String,
        default: '',
      },
      metaDescription: {
        type: String,
        default: '',
      },
      focusKeywords: [
        {
          type: String,
        },
      ],
      canonicalUrl: {
        type: String,
        default: '',
      },
      ogTitle: {
        type: String,
        default: '',
      },
      ogDescription: {
        type: String,
        default: '',
      },
      ogImage: {
        type: String,
        default: '',
      },
      customSchemaJson: {
        type: String,
        default: '',
      },
      faqs: [
        {
          q: { type: String },
          a: { type: String },
        },
      ],
    },
  },
  { timestamps: true }
);

citySchema.pre('save', function () {
  if (this.name && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
});

module.exports = mongoose.model('City', citySchema);
