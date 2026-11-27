const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema(
  {
    quoteNumber: {
      type: String,
      unique: true,
      required: true,
    },
    clientName: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      default: '',
    },
    items: [
      {
        productName: String,
        quantity: Number,
        estimatedUnitPrice: Number,
      },
    ],
    totalEstimate: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'INR',
    },
    status: {
      type: String,
      enum: ['Draft', 'Sent', 'Accepted', 'Rejected', 'Expired'],
      default: 'Draft',
    },
    validUntil: {
      type: Date,
      default: () => new Date(+new Date() + 15 * 24 * 60 * 60 * 1000), // 15 days
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Quote', quoteSchema);
