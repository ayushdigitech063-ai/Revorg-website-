/**
 * Mock Data for REVORG Admin Dashboard & Analytics
 * NOTE: For demonstration only. Not actual business performance.
 */

export const adminDashboardStats = {
  totalProducts: 48,
  totalProductsChange: "+12% this month",
  totalCategories: 6,
  totalCategoriesChange: "2 new collections",
  totalEnquiries: 184,
  totalEnquiriesChange: "+24.5% vs last month",
  pendingQuotes: 14,
  pendingQuotesChange: "5 high-value corporate",
  totalCustomers: 128,
  totalCustomersChange: "+18 new this quarter",
  newsletterSubscribers: 1420,
  newsletterSubscribersChange: "+86 this week",
};

export const monthlyEnquiriesData = [
  { month: "Jun", enquiries: 65, converted: 42 },
  { month: "Jul", enquiries: 84, converted: 58 },
  { month: "Aug", enquiries: 112, converted: 79 },
  { month: "Sep", enquiries: 140, converted: 98 },
  { month: "Oct", enquiries: 168, converted: 122 },
  { month: "Nov", enquiries: 184, converted: 145 },
];

export const monthlyRevenueData = [
  { month: "Jun", revenue: 4.8 },
  { month: "Jul", revenue: 6.2 },
  { month: "Aug", revenue: 8.5 },
  { month: "Sep", revenue: 11.2 },
  { month: "Oct", revenue: 14.8 },
  { month: "Nov", revenue: 18.4 },
];

export const categoryDistributionData = [
  { name: "Welcome Kits", value: 38, color: "#103B25" },
  { name: "Executive Gifts", value: 24, color: "#174F32" },
  { name: "Branded Merchandise", value: 20, color: "#2E7D52" },
  { name: "Festive Hampers", value: 18, color: "#C5B99F" },
];

export const recentEnquiriesData = [
  {
    id: "ENQ-9021",
    customer: "Priya Sundaram",
    company: "Zomato Ltd",
    email: "priya.s@zomato.com",
    category: "Welcome Kits",
    units: 120,
    date: "26 Nov 2026",
    status: "New",
  },
  {
    id: "ENQ-9020",
    customer: "Vikram Malhotra",
    company: "Razorpay Inc",
    email: "vikram@razorpay.com",
    category: "Executive Gifts",
    units: 50,
    date: "25 Nov 2026",
    status: "Pending",
  },
  {
    id: "ENQ-9019",
    customer: "Ananya Iyer",
    company: "CRED Tech",
    email: "ananya@cred.club",
    category: "Branded Merchandise",
    units: 250,
    date: "24 Nov 2026",
    status: "Contacted",
  },
  {
    id: "ENQ-9018",
    customer: "Rohan Kapoor",
    company: "Infosys Ltd",
    email: "rohan.k@infosys.com",
    category: "Festive Hampers",
    units: 500,
    date: "23 Nov 2026",
    status: "Completed",
  },
  {
    id: "ENQ-9017",
    customer: "Kavita Rao",
    company: "Swiggy Corporate",
    email: "kavita.rao@swiggy.in",
    category: "Welcome Kits",
    units: 80,
    date: "22 Nov 2026",
    status: "Completed",
  },
];
