import { apiFetch } from './apiClient';

const QUOTES_STORAGE_KEY = 'revorg_admin_quotes';
const CUSTOMERS_STORAGE_KEY = 'revorg_admin_customers';

const defaultQuotes = [
  {
    id: 'QT-2026-089',
    company: 'Zomato Enterprise',
    customer: 'Vikramaditya Roy',
    email: 'v.roy@zomato.in',
    phone: '+91 98765 43210',
    requestedItem: 'Regal Leather Executive Notebook & Pen Set',
    quantity: 250,
    unitPrice: 1850,
    budgetEstimate: '₹4,62,500',
    status: 'Sent',
    validUntil: '15 Dec 2026',
    date: '26 Nov 2026',
  },
  {
    id: 'QT-2026-088',
    company: 'Deloitte India',
    customer: 'Ananya Deshmukh',
    email: 'ananya.d@deloitte.com',
    phone: '+91 91234 56789',
    requestedItem: 'Acoustic Walnut Wireless Hub + Tumbler',
    quantity: 600,
    unitPrice: 3000,
    budgetEstimate: '₹18,00,000',
    status: 'Draft',
    validUntil: '20 Dec 2026',
    date: '25 Nov 2026',
  },
  {
    id: 'QT-2026-087',
    company: 'Razorpay',
    customer: 'Rohan Mehra',
    email: 'rohan.m@razorpay.com',
    phone: '+91 99887 76655',
    requestedItem: 'Artisan Ceramic Travel Tumblers',
    quantity: 1200,
    unitPrice: 1200,
    budgetEstimate: '₹14,40,000',
    status: 'Accepted',
    validUntil: '10 Dec 2026',
    date: '24 Nov 2026',
  },
];

const defaultCustomers = [
  {
    id: 'CUST-001',
    name: 'Rohan Mehra',
    company: 'Razorpay',
    email: 'rohan.m@razorpay.com',
    phone: '+91 99887 76655',
    totalOrders: 3,
    lifetimeVolume: '₹28,50,000',
    tier: 'Platinum Enterprise',
    city: 'Bangalore / Mumbai',
    lastOrder: '24 Nov 2026',
    status: 'Active',
  },
  {
    id: 'CUST-002',
    name: 'Pooja Kashyap',
    company: 'CRED',
    email: 'pooja.k@cred.club',
    phone: '+91 97711 22334',
    totalOrders: 2,
    lifetimeVolume: '₹12,40,000',
    tier: 'Gold Partner',
    city: 'Bangalore',
    lastOrder: '18 Nov 2026',
    status: 'Active',
  },
];

export const quoteCustomerService = {
  getQuotes() {
    if (typeof window === 'undefined') return defaultQuotes;
    const stored = localStorage.getItem(QUOTES_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(defaultQuotes));
      return defaultQuotes;
    }
    try {
      return JSON.parse(stored);
    } catch {
      return defaultQuotes;
    }
  },

  createQuote(data) {
    const quotes = this.getQuotes();
    const newQuote = {
      id: `QT-2026-${String(quotes.length + 101).padStart(3, '0')}`,
      company: data.company || 'Corporate Client',
      customer: data.customer || data.name || 'Client Representative',
      email: data.email || 'client@enterprise.com',
      phone: data.phone || '',
      requestedItem: data.requestedItem || 'Executive Gift Set',
      quantity: Number(data.quantity) || 50,
      unitPrice: Number(data.unitPrice) || 1000,
      budgetEstimate: `₹${((Number(data.quantity) || 50) * (Number(data.unitPrice) || 1000)).toLocaleString('en-IN')}`,
      status: data.status || 'Draft', // Draft | Sent | Accepted | Rejected
      validUntil: data.validUntil || '15 Days from Issue',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    };

    const updated = [newQuote, ...quotes];
    if (typeof window !== 'undefined') {
      localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(updated));
    }

    // If already created as Accepted, immediately convert to Customer
    if (newQuote.status === 'Accepted') {
      this.convertToCustomer(newQuote);
    }

    return newQuote;
  },

  updateQuoteStatus(id, newStatus) {
    const quotes = this.getQuotes();
    let approvedQuote = null;

    const updated = quotes.map((q) => {
      if (q.id === id) {
        if (newStatus === 'Accepted') approvedQuote = q;
        return { ...q, status: newStatus };
      }
      return q;
    });

    if (typeof window !== 'undefined') {
      localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(updated));
    }

    // AUTO-CONVERT TO CUSTOMER IF QUOTE ACCEPTED
    if (approvedQuote) {
      this.convertToCustomer(approvedQuote);
    }

    return updated;
  },

  getCustomers() {
    if (typeof window === 'undefined') return defaultCustomers;
    const stored = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(defaultCustomers));
      return defaultCustomers;
    }
    try {
      return JSON.parse(stored);
    } catch {
      return defaultCustomers;
    }
  },

  convertToCustomer(quote) {
    const customers = this.getCustomers();
    // Check if customer already exists for this company
    const existingIndex = customers.findIndex(
      (c) => c.company.toLowerCase() === quote.company.toLowerCase()
    );

    if (existingIndex !== -1) {
      // Increase orders count
      customers[existingIndex].totalOrders += 1;
      customers[existingIndex].lastOrder = new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } else {
      const newCustomer = {
        id: `CUST-${String(customers.length + 1).padStart(3, '0')}`,
        name: quote.customer,
        company: quote.company,
        email: quote.email,
        phone: quote.phone,
        totalOrders: 1,
        lifetimeVolume: quote.budgetEstimate,
        tier: 'Gold Partner',
        city: 'Delhi NCR',
        lastOrder: new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Active',
      };
      customers.unshift(newCustomer);
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
      window.dispatchEvent(new CustomEvent('revorg_customer_added'));
    }
  },
};
