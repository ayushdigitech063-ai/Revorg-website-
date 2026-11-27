const mongoose = require('mongoose');

const contactInfoSchema = new mongoose.Schema(
  {
    hero: {
      badge: { type: String, default: 'GET IN TOUCH' },
      title: { type: String, default: 'Let’s Craft Your Corporate Gifting' },
      description: {
        type: String,
        default:
          'Whether you need customized employee welcome kits, executive VIP hampers, or festive brand boxes, our team is here to assist.',
      },
    },
    contactInfo: {
      tag: { type: String, default: 'CONTACT INFORMATION' },
      title: { type: String, default: 'We’d Love to Hear From You.' },
      description: {
        type: String,
        default:
          'Reach out for bespoke quotations, product catalogs, sample box requests, or warehouse dispatch inquiries.',
      },
      email: { type: String, default: 'corporate@revorg.com' },
      phone: { type: String, default: '+91 98765 43210 / +91 91234 56789' },
      address: {
        type: String,
        default:
          'REVORG Brand Studio, Tech Innovation Hub, Sector 62, Noida, NCR, India',
      },
      businessHours: {
        type: String,
        default: 'Monday – Saturday: 9:30 AM – 7:00 PM IST',
      },
    },
    formSection: {
      badge: { type: String, default: 'SEND A DIRECT MESSAGE' },
      title: { type: String, default: 'How Can We Assist Your Brand?' },
      description: {
        type: String,
        default:
          'Fill out the form below and an account manager will respond with recommendations and pricing within 4 hours.',
      },
      submitButtonText: { type: String, default: 'Send Message' },
    },
  },
  { timestamps: true }
);

contactInfoSchema.statics.getOrCreateDefault = async function () {
  let doc = await this.findOne();
  if (!doc) {
    doc = await this.create({
      hero: {
        badge: 'GET IN TOUCH',
        title: 'Let’s Craft Your Corporate Gifting',
        description:
          'Whether you need customized employee welcome kits, executive VIP hampers, or festive brand boxes, our team is here to assist.',
      },
      contactInfo: {
        tag: 'CONTACT INFORMATION',
        title: 'We’d Love to Hear From You.',
        description:
          'Reach out for bespoke quotations, product catalogs, sample box requests, or warehouse dispatch inquiries.',
        email: 'corporate@revorg.com',
        phone: '+91 98765 43210 / +91 91234 56789',
        address:
          'REVORG Brand Studio, Tech Innovation Hub, Sector 62, Noida, NCR, India',
        businessHours: 'Monday – Saturday: 9:30 AM – 7:00 PM IST',
      },
      formSection: {
        badge: 'SEND A DIRECT MESSAGE',
        title: 'How Can We Assist Your Brand?',
        description:
          'Fill out the form below and an account manager will respond with recommendations and pricing within 4 hours.',
        submitButtonText: 'Send Message',
      },
    });
  }
  return doc;
};

module.exports = mongoose.model('ContactInfo', contactInfoSchema);
