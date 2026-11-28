import { apiFetch } from './apiClient';

const ENQUIRIES_STORAGE_KEY = 'revorg_admin_enquiries';

const defaultEnquiries = [
  {
    _id: 'enq-101',
    name: 'Vikramaditya Roy',
    company: 'Zomato Enterprise',
    email: 'v.roy@zomato.in',
    phone: '+91 98765 43210',
    category: 'Executive Kits',
    quantity: 250,
    budget: '₹2,500 / kit',
    message: 'Requirement for annual leadership summit welcome boxes with debossed names.',
    status: 'New',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'enq-102',
    name: 'Ananya Deshmukh',
    company: 'Deloitte India',
    email: 'ananya.d@deloitte.com',
    phone: '+91 91234 56789',
    category: 'Tech Gadgets',
    quantity: 600,
    budget: '₹3,000 / kit',
    message: 'Festive onboarding gift set with customized ANC earbuds and leather journal.',
    status: 'Contacted',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export const enquiryService = {
  /**
   * Submit enquiry from public website / Quote modal
   */
  async submitEnquiry(enquiryData) {
    const payload = {
      name: enquiryData.name || 'Anonymous Client',
      email: enquiryData.email,
      phone: enquiryData.phone || '',
      company: enquiryData.company || 'Enterprise Client',
      category: enquiryData.category || enquiryData.product || 'General Gifting',
      product: enquiryData.product || '',
      location: enquiryData.location || enquiryData.city || '',
      city: enquiryData.city || enquiryData.location || '',
      quantity: Number(enquiryData.quantity) || 50,
      budget: enquiryData.budget || 'Flexible',
      message: (enquiryData.message && enquiryData.message.trim().length >= 5) 
        ? enquiryData.message.trim() 
        : `Corporate Gifting Quote Request for ${enquiryData.product || 'Custom Hampers'}`,
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    let saved = null;
    let backendErrorMessage = null;
    try {
      const response = await apiFetch('/enquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (response?.success && response.data) {
        saved = response.data;
      }
    } catch (error) {
      console.warn('[enquiryService] Backend submission failed:', error.message);
      // If validation error (400), throw directly so user sees the exact reason!
      if (error.status === 400 || error.data?.errors) {
        throw error;
      }
      backendErrorMessage = error.message;
    }

    if (!saved) {
      saved = { _id: `enq-${Date.now()}`, ...payload };
    }

    // Always mirror to localStorage for instant Super Admin Bell alert
    if (typeof window !== 'undefined') {
      const current = this.getLocalEnquiries();
      const updated = [saved, ...current];
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      // Dispatch custom window event so Admin Topbar Bell updates instantly
      window.dispatchEvent(new CustomEvent('revorg_new_lead', { detail: saved }));
    }

    return {
      success: true,
      message: 'Your enquiry has been received. Our team will contact you within 4 hours.',
      data: saved,
    };
  },

  getLocalEnquiries() {
    if (typeof window === 'undefined') return defaultEnquiries;
    const stored = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(defaultEnquiries));
      return defaultEnquiries;
    }
    try {
      return JSON.parse(stored);
    } catch {
      return defaultEnquiries;
    }
  },

  /**
   * Fetch all enquiries for Super Admin
   */
  async getEnquiries() {
    try {
      const response = await apiFetch('/enquiries');
      if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
        if (typeof window !== 'undefined') {
          localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(response.data));
        }
        return response.data;
      }
    } catch (error) {
      console.warn('[enquiryService] Using local store fallback');
    }
    return this.getLocalEnquiries();
  },

  async updateStatus(id, newStatus) {
    try {
      await apiFetch(`/enquiries/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
    } catch {}

    if (typeof window !== 'undefined') {
      const current = this.getLocalEnquiries();
      const updated = current.map((e) => (e._id === id || e.id === id ? { ...e, status: newStatus } : e));
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    }
  },
};
