const { ApiResponse } = require('../utils/ApiResponse');
const { asyncHandler } = require('../utils/asyncHandler');

const getStats = asyncHandler(async (req, res) => {
  const stats = {
    totalProducts: 48,
    totalCategories: 6,
    totalEnquiries: 184,
    pendingQuotes: 14,
    totalCustomers: 128,
    subscribers: 1420,
    changes: {
      products: "+12% this month",
      categories: "2 new collections",
      enquiries: "+24.5% vs last month",
      quotes: "5 high-value corporate",
      customers: "+18 new this quarter",
      subscribers: "+86 this week"
    }
  };
  return res.status(200).json(new ApiResponse(200, stats, 'Dashboard stats retrieved'));
});

const getAnalytics = asyncHandler(async (req, res) => {
  const analytics = {
    monthlyEnquiries: [
      { month: 'Jun', total: 65, converted: 42 },
      { month: 'Jul', total: 84, converted: 58 },
      { month: 'Aug', total: 112, converted: 75 },
      { month: 'Sep', total: 140, converted: 98 },
      { month: 'Oct', total: 170, converted: 122 },
      { month: 'Nov', total: 184, converted: 145 },
    ],
    categoryShare: [
      { name: 'Welcome Kits', value: 38, color: '#0d3b2e' },
      { name: 'Executive Gifts', value: 24, color: '#13513f' },
      { name: 'Branded Merchandise', value: 20, color: '#2d6a4f' },
      { name: 'Festive Hampers', value: 18, color: '#b59357' },
    ],
    monthlyRevenue: [
      { month: 'Jun', amount: 8.5 },
      { month: 'Jul', amount: 11.2 },
      { month: 'Aug', amount: 14.8 },
      { month: 'Sep', amount: 18.2 },
      { month: 'Oct', amount: 22.5 },
      { month: 'Nov', amount: 26.8 },
    ]
  };
  return res.status(200).json(new ApiResponse(200, analytics, 'Analytics data retrieved'));
});

const getRecentActivity = asyncHandler(async (req, res) => {
  const recentEnquiries = [
    { id: 'ENQ-2026-089', customer: 'Vikramaditya Roy', company: 'Zomato Enterprise', email: 'v.roy@zomato.in', category: 'Executive Kits', date: '26 Nov 2026', status: 'New' },
    { id: 'ENQ-2026-088', customer: 'Ananya Deshmukh', company: 'Deloitte India', email: 'ananya.d@deloitte.com', category: 'Tech Gadgets', date: '25 Nov 2026', status: 'Contacted' },
    { id: 'ENQ-2026-087', customer: 'Rohan Mehra', company: 'Razorpay', email: 'rohan.m@razorpay.com', category: 'Drinkware', date: '24 Nov 2026', status: 'Pending' },
    { id: 'ENQ-2026-086', customer: 'Pooja Kashyap', company: 'CRED', email: 'pooja.k@cred.club', category: 'Executive Kits', date: '23 Nov 2026', status: 'Completed' },
    { id: 'ENQ-2026-085', customer: 'Sameer Sen', company: 'Swiggy Instamart', email: 'sameer.s@swiggy.in', category: 'Festive Hampers', date: '22 Nov 2026', status: 'Contacted' },
  ];
  return res.status(200).json(new ApiResponse(200, recentEnquiries, 'Recent activity retrieved'));
});

module.exports = { getStats, getAnalytics, getRecentActivity };
