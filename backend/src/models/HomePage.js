const mongoose = require('mongoose');

const homePageSchema = new mongoose.Schema(
  {
    hero: {
      badge: { type: String, default: 'Corporate Gifting Solutions' },
      titleLine1: { type: String, default: 'Gifts That Make' },
      titleLine2: { type: String, default: 'Your Brand' },
      titleHighlight: { type: String, default: 'Unforgettable.' },
      description: {
        type: String,
        default:
          'Thoughtfully curated corporate gifts, employee welcome kits and branded merchandise that bring people and brands closer.',
      },
      exploreBtnText: { type: String, default: 'Explore Our Collection' },
      exploreBtnLink: { type: String, default: '#categories' },
      videoBtnText: { type: String, default: 'Watch Video' },
      videoUrl: { type: String, default: '' },
      bannerImage: {
        type: String,
        default: '/images/hero/hero-banner-main.jpg',
      },
      slideImages: {
        type: [String],
        default: [
          '/images/hero/hero-slide-2.jpg',
          '/images/hero/hero-slide-3.jpg',
          '/images/hero/hero-slide-4.jpg',
        ],
      },
      slides: [
        {
          badge: { type: String, default: 'Corporate Gifting Solutions' },
          titleLine1: { type: String, default: 'Gifts That Make' },
          titleLine2: { type: String, default: 'Your Brand' },
          titleHighlight: { type: String, default: 'Unforgettable.' },
          description: {
            type: String,
            default:
              'Thoughtfully curated corporate gifts, employee welcome kits and branded merchandise that bring people and brands closer.',
          },
          image: {
            type: String,
            default: '/images/hero/hero-banner-main.jpg',
          },
        },
      ],
    },
    whyChooseUs: {
      heading: { type: String, default: 'Why Choose \nREVORG?' },
      description: {
        type: String,
        default:
          'We go beyond gifting. We create lasting impressions with quality, creativity and care.',
      },
      ctaText: { type: String, default: 'Learn More' },
      ctaLink: { type: String, default: '#quote' },
      features: [
        {
          title: { type: String, required: true },
          iconName: { type: String, default: 'Gem' },
        },
      ],
    },
    howItWorks: {
      badge: { type: String, default: 'REVORG' },
      title: { type: String, default: 'How It Works' },
      subtitle: {
        type: String,
        default: 'Three simple steps to curate seamless corporate gifting.',
      },
      steps: [
        {
          title: { type: String, required: true },
          desc: { type: String, required: true },
        },
      ],
    },
    faqs: [
      {
        q: { type: String, required: true },
        a: { type: String, required: true },
      },
    ],
    ctaSection: {
      badge: { type: String, default: 'Custom Corporate Orders' },
      title: {
        type: String,
        default: 'Get a Quote for Your Corporate Gifting Needs.',
      },
      description: {
        type: String,
        default:
          'From bespoke onboarding boxes to grand festival hampers, let us craft premium gifting experiences tailored to your brand identity and budget.',
      },
      points: [
        { type: String }
      ],
    },
  },
  { timestamps: true }
);

const defaultFeatures = [
  { title: 'Premium Quality', iconName: 'Gem' },
  { title: 'Custom Branding', iconName: 'PenTool' },
  { title: 'Curated Excellence', iconName: 'Award' },
  { title: 'Pan-India Delivery', iconName: 'Truck' },
  { title: 'Reliable Fulfillment', iconName: 'ShieldCheck' },
  { title: 'Dedicated Support', iconName: 'Headphones' },
];

const defaultSteps = [
  {
    title: 'Choose Your Gift',
    desc: 'Explore our curated collection of luxury kits and merchandise.',
  },
  {
    title: 'Personalize It',
    desc: 'Add custom branding, company logo, packaging, and cards.',
  },
  {
    title: 'We Deliver',
    desc: 'Seamless, on-time doorstep dispatch across India.',
  },
];

const defaultFaqs = [
  {
    q: 'Can we customize products with our company logo and brand colors?',
    a: 'Yes, absolutely! Every item from Welcome Kits to Executive Merchandise can be personalized with your official logo via laser engraving, UV printing, embroidery, or debossing.',
  },
  {
    q: 'What is the minimum order quantity (MOQ) for corporate gifts?',
    a: 'Our standard minimum order quantity starts as low as 25 to 50 units depending on the product tier, with tiered discounts for bulk orders of 100+ and 500+ units.',
  },
  {
    q: 'Do you deliver to multiple employee addresses across India?',
    a: 'Yes, we handle seamless pan-India direct-to-doorstep dispatch for remote employee onboarding, festive gifting, and client celebrations with real-time tracking.',
  },
  {
    q: 'What is the typical turnaround time for custom branded hampers?',
    a: 'Standard customized hampers typically dispatch within 5–7 business days following digital mock-up and sample approval. Express delivery options are also available.',
  },
];

const defaultCtaPoints = ['Custom Logo Branding', 'Bulk Pricing Tiers'];

homePageSchema.statics.getOrCreateDefault = async function () {
  let doc = await this.findOne();
  if (!doc) {
    doc = await this.create({
      whyChooseUs: {
        heading: 'Why Choose \nREVORG?',
        description:
          'We go beyond gifting. We create lasting impressions with quality, creativity and care.',
        ctaText: 'Learn More',
        ctaLink: '#quote',
        features: defaultFeatures,
      },
      howItWorks: {
        badge: 'REVORG',
        title: 'How It Works',
        subtitle: 'Three simple steps to curate seamless corporate gifting.',
        steps: defaultSteps,
      },
      faqs: defaultFaqs,
      ctaSection: {
        badge: 'Custom Corporate Orders',
        title: 'Get a Quote for Your Corporate Gifting Needs.',
        description:
          'From bespoke onboarding boxes to grand festival hampers, let us craft premium gifting experiences tailored to your brand identity and budget.',
        points: defaultCtaPoints,
      },
    });
  }
  return doc;
};

module.exports = mongoose.model('HomePage', homePageSchema);
