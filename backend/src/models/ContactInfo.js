const mongoose = require('mongoose');

const DEFAULT_CONTACT_INFO = {
  email: 'Info.revorg@gmail.com',
  phone: '+91 73032 32223',
  whatsappNumber: '917303232223',
  address: '6904, Nabi Karim Rd. Bagichi Allauddin, Paharganj, New Delhi 110055',
  businessHours: 'Monday – Saturday: 9:30 AM – 7:00 PM IST',
};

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
      email: { type: String, default: DEFAULT_CONTACT_INFO.email },
      phone: { type: String, default: DEFAULT_CONTACT_INFO.phone },
      whatsappNumber: { type: String, default: DEFAULT_CONTACT_INFO.whatsappNumber },
      address: {
        type: String,
        default: DEFAULT_CONTACT_INFO.address,
      },
      businessHours: {
        type: String,
        default: DEFAULT_CONTACT_INFO.businessHours,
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
        ...DEFAULT_CONTACT_INFO,
      },
      formSection: {
        badge: 'SEND A DIRECT MESSAGE',
        title: 'How Can We Assist Your Brand?',
        description:
          'Fill out the form below and an account manager will respond with recommendations and pricing within 4 hours.',
        submitButtonText: 'Send Message',
      },
    });
    return doc;
  }

  // Migrate untouched legacy placeholder defaults if still present in DB
  let needsSave = false;
  if (doc.contactInfo) {
    if (doc.contactInfo.email === 'corporate@revorg.com') {
      doc.contactInfo.email = DEFAULT_CONTACT_INFO.email;
      needsSave = true;
    }
    if (
      doc.contactInfo.phone === '+91 98765 43210 / +91 91234 56789' ||
      doc.contactInfo.phone === '+91 98765 43210'
    ) {
      doc.contactInfo.phone = DEFAULT_CONTACT_INFO.phone;
      needsSave = true;
    }
    if (!doc.contactInfo.whatsappNumber) {
      doc.contactInfo.whatsappNumber = DEFAULT_CONTACT_INFO.whatsappNumber;
      needsSave = true;
    }
    if (
      doc.contactInfo.address ===
      'REVORG Brand Studio, Tech Innovation Hub, Sector 62, Noida, NCR, India'
    ) {
      doc.contactInfo.address = DEFAULT_CONTACT_INFO.address;
      needsSave = true;
    }
    if (needsSave) {
      await doc.save();
    }
  }

  return doc;
};

module.exports = mongoose.model('ContactInfo', contactInfoSchema);
