const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema({
  year: { type: String, required: true },
  tag: { type: String, default: 'MILESTONE' },
  title: { type: String, required: true },
  desc: { type: String, required: true },
  highlight: { type: String, default: '' },
  iconName: { type: String, default: 'Sparkles' },
});

const statSchema = new mongoose.Schema({
  value: { type: String, required: true },
  label: { type: String, required: true },
});

const ourStorySchema = new mongoose.Schema(
  {
    hero: {
      badge: { type: String, default: 'THE REVORG PHILOSOPHY' },
      titleLine1: { type: String, default: 'More Than Merchandise.' },
      titleHighlight: { type: String, default: 'We Craft Meaningful Experiences.' },
      description: {
        type: String,
        default:
          'Corporate gifting should never be an afterthought. We merge thoughtful design, bespoke branding, and flawless pan-India logistics to create moments people genuinely cherish.',
      },
      bannerImage: {
        type: String,
        default: '/images/hero/hero-banner-main.jpg',
      },
      trustPills: [
        { type: String }
      ],
    },
    mission: {
      tag: { type: String, default: 'OUR JOURNEY' },
      title: {
        type: String,
        default: "Why Standard Gifting Simply Isn’t Enough Anymore.",
      },
      storyImage: {
        type: String,
        default: '/images/hero/hero-banner-main.jpg',
      },
      imageTag: { type: String, default: 'Est. 2021' },
      imageCaption: {
        type: String,
        default: 'Elevating Corporate Gifting Across India',
      },
      paragraphs: [
        { type: String }
      ],
      stats: [statSchema],
    },
    milestonesSection: {
      tag: { type: String, default: 'SUCCESS STORY & MILESTONES' },
      title: { type: String, default: 'How REVORG Grew Step by Step' },
      subtitle: {
        type: String,
        default:
          'From our genesis in 2021 to powering gifting for top enterprises—an authentic timeline of craftsmanship and scale.',
      },
      milestones: [milestoneSchema],
    },
    founder: {
      tag: { type: String, default: "FOUNDER'S NOTE & VISION" },
      quote: {
        type: String,
        default:
          '“When a gift feels truly special, the brand behind it becomes unforgettable.”',
      },
      name: { type: String, default: 'Aarav Mehra' },
      designation: {
        type: String,
        default: 'Founder & Chief Curator, REVORG',
      },
      image: { type: String, default: '/images/team/founder.jpg' },
      email: { type: String, default: 'aarav.mehra@revorg.com' },
      linkedinUrl: { type: String, default: 'https://linkedin.com' },
      bioParagraphs: [
        { type: String }
      ],
    },
    ctaSection: {
      title: {
        type: String,
        default: 'Ready to Create Unforgettable Gifting Moments?',
      },
      description: {
        type: String,
        default:
          'Speak directly with our brand gifting consultants to receive tailored mockups, catalog access, and transparent bulk pricing.',
      },
      btnText: { type: String, default: 'Request a Custom Quote' },
    },
  },
  { timestamps: true }
);

const defaultMilestones = [
  {
    year: '2021',
    tag: 'THE GENESIS',
    title: 'The Idea is Born',
    desc: 'Started in a modest studio with a clear mission: replace generic, throwaway corporate swag with luxury, design-first merchandise that employees and clients genuinely cherish.',
    highlight: 'First 10 Tech Startup Clients',
    iconName: 'Sparkles',
  },
  {
    year: '2022',
    tag: 'PAN-INDIA EXPANSION',
    title: 'Doorstep Fulfillment Network',
    desc: 'Built direct-to-doorstep remote onboarding logistics across 1,200+ pin codes in India, supporting the hybrid work revolution for fast-scaling enterprises.',
    highlight: '15,000+ Welcome Kits Dispatched',
    iconName: 'Boxes',
  },
  {
    year: '2024',
    tag: 'BESPOKE CRAFTSMANSHIP',
    title: 'In-House Customization Hub',
    desc: 'Expanded into high-precision laser engraving, debossing, and luxury rigid-box manufacturing, ensuring zero-defect quality and 4-hour turnaround on mockups.',
    highlight: '120+ Enterprise Partners Onboarded',
    iconName: 'Building2',
  },
  {
    year: '2026',
    tag: 'THE BENCHMARK',
    title: 'India’s Premier Corporate Gifting Brand',
    desc: 'Surpassed 50,000+ custom kits shipped, delivering sustainable luxury, tech combos, and memorable festive experiences for Fortune 500s and unicorn founders.',
    highlight: '99.4% On-Time Delivery Track Record',
    iconName: 'TrendingUp',
  },
];

const defaultStats = [
  { value: '50K+', label: 'Kits Delivered' },
  { value: '120+', label: 'Corporate Clients' },
  { value: '99.4%', label: 'On-Time Dispatch' },
];

const defaultTrustPills = [
  '100% Custom Tailored',
  'Curated Luxury Materials',
  'Pan-India Doorstep Delivery',
];

const defaultMissionParas = [
  'For years, corporate gifts were generic pens, flimsy folders, and uninspired boxes that ended up forgotten in desk drawers. We knew modern teams, ambitious founders, and enterprise leaders deserved better.',
  'REVORG was built to bridge luxury craftsmanship with seamless corporate execution. We treat every kit as a physical manifestation of your company’s values—utilitarian, beautiful, and delightfully memorable.',
  'Today, hundreds of top startups, multinational tech firms, and legacy enterprises trust us with their high-stakes welcome onboarding kits, festive celebrations, and VIP client loyalty hampers.',
];

const defaultFounderParas = [
  'I started REVORG after seeing how much thought companies put into hiring great minds and winning marquee clients—yet when it came to welcoming or thanking them, they handed over mass-produced plastic pens and hollow hampers.',
  'Our mission is straightforward: build gifting collateral that people keep on their work desks for years, use with pride, and instantly associate with excellence. Every single box we seal is held to that standard.',
];

ourStorySchema.statics.getOrCreateDefault = async function () {
  let doc = await this.findOne();
  if (!doc) {
    doc = await this.create({
      hero: {
        badge: 'THE REVORG PHILOSOPHY',
        titleLine1: 'More Than Merchandise.',
        titleHighlight: 'We Craft Meaningful Experiences.',
        description:
          'Corporate gifting should never be an afterthought. We merge thoughtful design, bespoke branding, and flawless pan-India logistics to create moments people genuinely cherish.',
        bannerImage: '/images/hero/hero-banner-main.jpg',
        trustPills: defaultTrustPills,
      },
      mission: {
        tag: 'OUR JOURNEY',
        title: "Why Standard Gifting Simply Isn’t Enough Anymore.",
        storyImage: '/images/hero/hero-banner-main.jpg',
        imageTag: 'Est. 2021',
        imageCaption: 'Elevating Corporate Gifting Across India',
        paragraphs: defaultMissionParas,
        stats: defaultStats,
      },
      milestonesSection: {
        tag: 'SUCCESS STORY & MILESTONES',
        title: 'How REVORG Grew Step by Step',
        subtitle:
          'From our genesis in 2021 to powering gifting for top enterprises—an authentic timeline of craftsmanship and scale.',
        milestones: defaultMilestones,
      },
      founder: {
        tag: "FOUNDER'S NOTE & VISION",
        quote:
          '“When a gift feels truly special, the brand behind it becomes unforgettable.”',
        name: 'Aarav Mehra',
        designation: 'Founder & Chief Curator, REVORG',
        image: '/images/team/founder.jpg',
        email: 'aarav.mehra@revorg.com',
        linkedinUrl: 'https://linkedin.com',
        bioParagraphs: defaultFounderParas,
      },
      ctaSection: {
        title: 'Ready to Create Unforgettable Gifting Moments?',
        description:
          'Speak directly with our brand gifting consultants to receive tailored mockups, catalog access, and transparent bulk pricing.',
        btnText: 'Request a Custom Quote',
      },
    });
  }
  return doc;
};

module.exports = mongoose.model('OurStory', ourStorySchema);
