const { ApiResponse } = require('../utils/ApiResponse');
const { asyncHandler } = require('../utils/asyncHandler');

// Quotes Controller
const quotes = [
  { id: 'QT-901', clientName: 'Vikramaditya Roy', company: 'Zomato Enterprise', totalEstimate: 462500, status: 'Sent', date: '2026-11-25' },
  { id: 'QT-902', clientName: 'Ananya Deshmukh', company: 'Deloitte India', totalEstimate: 1800000, status: 'Draft', date: '2026-11-24' },
  { id: 'QT-903', clientName: 'Rohan Mehra', company: 'Razorpay', totalEstimate: 1440000, status: 'Accepted', date: '2026-11-22' }
];

const getQuotes = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, quotes, 'Quotes retrieved'));
});

// Customers Controller
const customers = [
  { id: 'CUST-01', name: 'Vikramaditya Roy', company: 'Zomato Enterprise', email: 'v.roy@zomato.in', orders: 12, tier: 'Platinum', status: 'Active' },
  { id: 'CUST-02', name: 'Ananya Deshmukh', company: 'Deloitte India', email: 'ananya.d@deloitte.com', orders: 8, tier: 'Gold', status: 'Active' },
  { id: 'CUST-03', name: 'Rohan Mehra', company: 'Razorpay', email: 'rohan.m@razorpay.com', orders: 5, tier: 'Silver', status: 'Active' }
];

const getCustomers = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, customers, 'Customers retrieved'));
});

// Testimonials Controller
let testimonials = [
  { id: 'TM-01', author: 'Arjun Kapoor', designation: 'Head of People, Zomato', company: 'Zomato Enterprise', text: 'REVORG transformed our pan-India employee welcome packs. The quality and laser-engraving were flawless.', rating: 5, status: 'Published' },
  { id: 'TM-02', author: 'Priya Sundaram', designation: 'Director of Marketing, Razorpay', company: 'Razorpay', text: 'Bespoke corporate gifting at its finest. Delivered 1,200 kits across 14 cities with zero delay.', rating: 5, status: 'Published' },
  { id: 'TM-03', author: 'Vikram Sethi', designation: 'VP HR, Microsoft India', company: 'Microsoft', text: 'The luxury wooden finish and premium executive kits received phenomenal praise from our leadership council.', rating: 5, status: 'Published' },
  { id: 'TM-04', author: 'Meera Nambiar', designation: 'Operations Lead, Swiggy', company: 'Swiggy', text: 'Seamless bulk dispatch and customized packaging. REVORG is our permanent gifting partner.', rating: 5, status: 'Published' },
];

const getTestimonials = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, testimonials, 'Testimonials retrieved'));
});

const createTestimonial = asyncHandler(async (req, res) => {
  const { author, designation, company, text, rating, status } = req.body;
  const newT = {
    id: `TM-${Date.now()}`,
    author: author || 'Corporate Partner',
    designation: designation || 'Procurement Lead',
    company: company || 'Enterprise Client',
    text: text || 'Exceptional gifting experience with REVORG.',
    rating: Number(rating) || 5,
    status: status || 'Published',
  };
  testimonials.unshift(newT);
  res.status(201).json(new ApiResponse(201, newT, 'Testimonial added successfully'));
});

const deleteTestimonial = asyncHandler(async (req, res) => {
  const { id } = req.params;
  testimonials = testimonials.filter((t) => t.id !== id);
  res.status(200).json(new ApiResponse(200, { id }, 'Testimonial deleted successfully'));
});

// Brands Controller
let brands = [
  { id: 'BR-01', name: 'Uber', logoText: 'Uber', logo: '', status: 'Active', priority: 1 },
  { id: 'BR-02', name: 'Google', logoText: 'Google', logo: '', status: 'Active', priority: 2 },
  { id: 'BR-03', name: 'Microsoft', logoText: 'Microsoft', logo: '', status: 'Active', priority: 3 },
  { id: 'BR-04', name: 'Swiggy', logoText: 'Swiggy', logo: '', status: 'Active', priority: 4 },
  { id: 'BR-05', name: 'Zomato', logoText: 'Zomato', logo: '', status: 'Active', priority: 5 },
  { id: 'BR-06', name: 'Razorpay', logoText: 'Razorpay', logo: '', status: 'Active', priority: 6 },
];

const getBrands = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, brands, 'Brands retrieved'));
});

const createBrand = asyncHandler(async (req, res) => {
  const { name, logoText, logo, status, priority } = req.body;
  const newB = {
    id: `BR-${Date.now()}`,
    name: name || logoText || 'New Brand',
    logoText: logoText || name || 'Brand',
    logo: logo || '',
    status: status || 'Active',
    priority: Number(priority) || brands.length + 1,
  };
  brands.push(newB);
  res.status(201).json(new ApiResponse(201, newB, 'Brand added successfully'));
});

const deleteBrand = asyncHandler(async (req, res) => {
  const { id } = req.params;
  brands = brands.filter((b) => b.id !== id);
  res.status(200).json(new ApiResponse(200, { id }, 'Brand deleted successfully'));
});

// Newsletter Controller
const subscribers = [
  { id: 'SUB-01', email: 'corporate.buyer@tcs.com', status: 'Subscribed', date: '2026-11-20' },
  { id: 'SUB-02', email: 'events@flipkart.com', status: 'Subscribed', date: '2026-11-22' }
];

const getSubscribers = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, subscribers, 'Subscribers retrieved'));
});

const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body;
  res.status(201).json(new ApiResponse(201, { email }, 'Thank you for subscribing to REVORG'));
});

// Settings Controller
let settingsState = {
  companyName: 'REVORG Corporate Gifting',
  supportEmail: 'Info.revorg@gmail.com',
  supportPhone: '+91 73032 32223',
  whatsappNumber: '917303232223',
  address: '6904, Nabi Karim Rd. Bagichi Allauddin, Paharganj, New Delhi 110055',
  currency: 'INR',
  minimumOrderValue: 25000,
  enableAutoQuotes: true
};

const getSettings = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, settingsState, 'Settings retrieved'));
});

const updateSettings = asyncHandler(async (req, res) => {
  settingsState = { ...settingsState, ...req.body };
  res.status(200).json(new ApiResponse(200, settingsState, 'Settings updated'));
});

module.exports = {
  getQuotes,
  getCustomers,
  getTestimonials,
  createTestimonial,
  deleteTestimonial,
  getBrands,
  createBrand,
  deleteBrand,
  getSubscribers,
  subscribeNewsletter,
  getSettings,
  updateSettings
};
