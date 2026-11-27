const mongoose = require('mongoose');
const { env } = require('../src/config/environment');

const Product = require('../src/models/Product');
const Category = require('../src/models/Category');
const City = require('../src/models/City');

const initialCategories = [
  {
    name: 'Welcome Kits',
    slug: 'welcome-kits',
    description: 'A warm welcome for newly joined talent.',
    image: '/images/categories/gift-boxes-hd.png',
    productCount: 2,
    status: 'Active',
  },
  {
    name: 'Executive Kits',
    slug: 'executive-kits',
    description: 'Refined luxury sets for leaders and VIP partners.',
    image: '/images/categories/premium-combos-hd.png',
    productCount: 2,
    status: 'Active',
  },
  {
    name: 'Drinkware',
    slug: 'drinkware',
    description: 'Insulated ceramic & stainless travel tumblers.',
    image: '/images/categories/gift-boxes-hd.png',
    productCount: 2,
    status: 'Active',
  },
  {
    name: 'Tech Gadgets',
    slug: 'tech-gadgets',
    description: 'Wireless chargers, ANC audio & modern desk hubs.',
    image: '/images/categories/premium-combos-hd.png',
    productCount: 1,
    status: 'Active',
  },
  {
    name: 'Branded Merchandise',
    slug: 'branded-merchandise',
    description: 'Custom apparel, laser-engraved pens & stationery.',
    image: '/images/categories/branded-merchandise-hd.png',
    productCount: 2,
    status: 'Active',
  },
  {
    name: 'Festive Hampers',
    slug: 'festive-hampers',
    description: 'Artisanal gourmet and celebratory gift boxes.',
    image: '/images/categories/gift-hampers-hd.png',
    productCount: 1,
    status: 'Active',
  },
];

const initialProducts = [
  {
    name: 'Insulated Bottle (500ml)',
    slug: 'insulated-bottle-500ml',
    category: 'Drinkware',
    price: 799,
    moq: 30,
    image: '/images/products/insulated-bottle-hd.png',
    description: 'Vacuum insulated double-walled temperature bottle with custom laser engraved company logo.',
    status: 'Active',
    isCustomizable: true,
    isFeatured: true,
  },
  {
    name: 'Regal Leather Executive Notebook & Pen Set',
    slug: 'regal-leather-executive-notebook-pen-set',
    category: 'Executive Kits',
    price: 1850,
    moq: 25,
    image: '/images/products/premium-notebook-hd.png',
    description: 'Handcrafted vegan leather journal with gold edge foiling and matte brass rollerball pen.',
    status: 'Active',
    isCustomizable: true,
    isFeatured: true,
  },
  {
    name: 'Artisan Ceramic Travel Mug',
    slug: 'artisan-ceramic-travel-mug',
    category: 'Drinkware',
    price: 649,
    moq: 40,
    image: '/images/products/ceramic-mug-hd.png',
    description: 'Matte finish ceramic exterior with splash-resistant lid and corporate crest branding.',
    status: 'Active',
    isCustomizable: true,
  },
  {
    name: 'Matte Brass Ballpoint Metal Pen',
    slug: 'matte-brass-ballpoint-metal-pen',
    category: 'Branded Merchandise',
    price: 299,
    moq: 100,
    image: '/images/products/metal-pen-hd.png',
    description: 'Balanced weighted pen with German ink refill and high-precision laser monogram.',
    status: 'Active',
    isCustomizable: true,
  },
  {
    name: 'Organic Heavyweight Canvas Tote',
    slug: 'organic-heavyweight-canvas-tote',
    category: 'Branded Merchandise',
    price: 599,
    moq: 50,
    image: '/images/products/canvas-tote-hd.png',
    description: '380 GSM sustainably sourced cotton canvas with screen-printed brand identity.',
    status: 'Active',
    isCustomizable: true,
  },
  {
    name: 'Royal Celebration Gourmet Hamper',
    slug: 'royal-celebration-gourmet-hamper',
    category: 'Festive Hampers',
    price: 2499,
    moq: 20,
    image: '/images/products/luxury-hamper-hd.png',
    description: 'Handcrafted rigid keepsake box containing premium dry fruits, brass diya, and artisanal chocolates.',
    status: 'Active',
    isCustomizable: true,
    isFeatured: true,
  },
  {
    name: 'Acoustic Walnut Wireless Charging Hub',
    slug: 'acoustic-walnut-wireless-charging-hub',
    category: 'Tech Gadgets',
    price: 2899,
    moq: 20,
    image: '/images/products/insulated-bottle-hd.png',
    description: 'Solid American walnut desk charging station with dual 15W Qi pads and subtle LED backlight.',
    status: 'Active',
    isCustomizable: true,
    isFeatured: true,
  },
  {
    name: 'Executive Leather Organizer Planner',
    slug: 'executive-leather-organizer-planner',
    category: 'Executive Kits',
    price: 1199,
    moq: 30,
    image: '/images/products/premium-notebook-hd.png',
    description: 'Refillable ring binder with card slots, passport sleeve, and embossed corporate emblem.',
    status: 'Active',
    isCustomizable: true,
  },
  {
    name: 'All-in-One Employee Welcome Box',
    slug: 'all-in-one-employee-welcome-box',
    category: 'Welcome Kits',
    price: 1899,
    moq: 25,
    image: '/images/products/luxury-hamper-hd.png',
    description: 'Includes customized bottle, diary, metal pen, tech pouch, and personalized welcome card.',
    status: 'Active',
    isCustomizable: true,
    isFeatured: true,
  },
  {
    name: 'Leadership Wooden Desk Valet',
    slug: 'leadership-wooden-desk-valet',
    category: 'Welcome Kits',
    price: 1499,
    moq: 25,
    image: '/images/products/ceramic-mug-hd.png',
    description: 'Natural polished wood desk tray with watch holder, phone stand and catch-all tray.',
    status: 'Active',
    isCustomizable: true,
  },
];

const initialCities = [
  {
    name: 'Gurgaon (Gurugram)',
    slug: 'gurgaon',
    state: 'Haryana',
    hubAreas: ['Cyber City', 'Golf Course Road', 'Udyog Vihar', 'Sohna Road', 'DLF Phase 1-5'],
    deliveryDays: '24–48 Hours Express Dispatch',
    sampleAvailable: true,
    tagline: 'Premier Corporate Gifting & Custom Welcome Kits for Gurgaon Startups & MNCs',
    status: 'Active',
  },
  {
    name: 'Noida',
    slug: 'noida',
    state: 'Uttar Pradesh',
    hubAreas: ['Sector 62', 'Sector 125', 'Noida Expressway', 'Sector 18', 'Advant Navis Hub'],
    deliveryDays: '24–48 Hours Doorstep Delivery',
    sampleAvailable: true,
    tagline: 'Custom Employee Onboarding Hampers & Tech Gifts for Noida IT Enterprises',
    status: 'Active',
  },
  {
    name: 'Delhi NCR',
    slug: 'delhi',
    state: 'Delhi',
    hubAreas: ['Connaught Place', 'Nehru Place', 'Okhla Phase 1-3', 'Aerocity', 'Barakhamba Road'],
    deliveryDays: 'Same Day Sample Dispatch | 24h Bulk',
    sampleAvailable: true,
    tagline: 'Luxury Corporate Gifting & Executive Hampers in the National Capital Region',
    status: 'Active',
  },
  {
    name: 'Faridabad',
    slug: 'faridabad',
    state: 'Haryana',
    hubAreas: ['Mathura Road', 'Sector 15', 'Industrial Area Sector 24', 'Greenfield Colony'],
    deliveryDays: '24–48 Hours',
    sampleAvailable: true,
    tagline: 'Industrial & Corporate Merchandising Solutions in Faridabad',
    status: 'Active',
  },
  {
    name: 'Bangalore',
    slug: 'bangalore',
    state: 'Karnataka',
    hubAreas: ['Whitefield', 'Electronic City', 'Koramangala', 'Indiranagar', 'Outer Ring Road (ORR)'],
    deliveryDays: '48–72 Hours Express Logistics',
    sampleAvailable: true,
    tagline: 'Modern Tech Hampers & Sustainable Welcome Boxes for India’s Tech Capital',
    status: 'Active',
  },
  {
    name: 'Mumbai',
    slug: 'mumbai',
    state: 'Maharashtra',
    hubAreas: ['BKC (Bandra Kurla Complex)', 'Lower Parel', 'Andheri East', 'Nariman Point', 'Powai'],
    deliveryDays: '48–72 Hours Doorstep Delivery',
    sampleAvailable: true,
    tagline: 'Luxury Leadership Gifts & Financial Enterprise Hampers in Mumbai',
    status: 'Active',
  },
];

async function seedDatabase() {
  try {
    console.log('[REVORG Database Seed] Connecting to MongoDB Atlas...');
    await mongoose.connect(env.MONGODB_URI);
    console.log('[REVORG Database Seed] Connected successfully!');

    // Clean & Insert Products with explicit slug
    await Product.deleteMany({});
    console.log('[Seed] Seeding products with unique slugs...');
    await Product.insertMany(initialProducts);
    console.log(`[Seed] Seeded ${initialProducts.length} products.`);

    // Check Categories
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      await Category.insertMany(initialCategories);
      console.log(`[Seed] Seeded ${initialCategories.length} categories.`);
    }

    // Check Cities
    const cityCount = await City.countDocuments();
    if (cityCount === 0) {
      await City.insertMany(initialCities);
      console.log(`[Seed] Seeded ${initialCities.length} cities.`);
    }

    console.log('[REVORG Database Seed] All products, categories & cities are 100% LIVE in MongoDB Atlas!');
    process.exit(0);
  } catch (err) {
    console.error('[Database Seed Error]:', err);
    process.exit(1);
  }
}

seedDatabase();
