const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      default: '',
    },
    company: {
      type: String,
      default: 'Independent Client',
    },
    category: {
      type: String,
      default: 'General Gifting',
    },
    product: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      default: '',
    },
    city: {
      type: String,
      default: '',
    },
    quantity: {
      type: Number,
      default: 50,
    },
    budget: {
      type: String,
      default: 'Flexible',
    },
    message: {
      type: String,
      default: 'Corporate Gifting Quote Request',
    },
    status: {
      type: String,
      enum: ['New', 'Pending', 'Contacted', 'Completed', 'Archived'],
      default: 'New',
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
