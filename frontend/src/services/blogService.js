import { apiFetch } from './apiClient';

export const blogService = {
  // Public
  async getPublicBlogs() {
    try {
      const res = await apiFetch('/blogs');
      return res?.data || [];
    } catch (err) {
      console.warn('[blogService] Falling back to local storage or empty blogs:', err.message);
      return this.getLocalBlogs();
    }
  },

  async getBlogBySlug(slug) {
    try {
      const res = await apiFetch(`/blogs/slug/${slug}`);
      return res?.data || null;
    } catch (err) {
      console.warn('[blogService] Fetch by slug error:', err.message);
      const all = this.getLocalBlogs();
      return all.find((b) => b.slug === slug) || null;
    }
  },

  // Admin
  async getAllBlogsAdmin() {
    try {
      const res = await apiFetch('/blogs/admin/all');
      return res?.data || [];
    } catch (err) {
      console.warn('[blogService] Admin fetch error:', err.message);
      return this.getLocalBlogs();
    }
  },

  async createBlog(data) {
    try {
      const res = await apiFetch('/blogs', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      return res?.data;
    } catch (err) {
      // Offline fallback
      const current = this.getLocalBlogs();
      const fallback = {
        _id: `blog-${Date.now()}`,
        slug: data.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
        createdAt: new Date().toISOString(),
        ...data,
      };
      const updated = [fallback, ...current];
      this.saveLocalBlogs(updated);
      return fallback;
    }
  },

  async updateBlog(id, data) {
    try {
      const res = await apiFetch(`/blogs/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      return res?.data;
    } catch (err) {
      const current = this.getLocalBlogs();
      const idx = current.findIndex((b) => b._id === id || b.slug === id);
      if (idx !== -1) {
        current[idx] = { ...current[idx], ...data, updatedAt: new Date().toISOString() };
        this.saveLocalBlogs(current);
        return current[idx];
      }
      throw err;
    }
  },

  async deleteBlog(id) {
    try {
      await apiFetch(`/blogs/${id}`, {
        method: 'DELETE',
      });
      return true;
    } catch (err) {
      const current = this.getLocalBlogs();
      const updated = current.filter((b) => b._id !== id && b.slug !== id);
      this.saveLocalBlogs(updated);
      return true;
    }
  },

  // Local storage helpers
  getLocalBlogs() {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem('revorg_blogs');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      {
        _id: 'blog-101',
        title: 'Top 10 Corporate Gifting Trends Shaping 2026',
        slug: 'top-10-corporate-gifting-trends-2026',
        excerpt: 'Explore how sustainable materials, hyper-personalized welcome kits, and luxury executive swag are redefining workplace culture in 2026.',
        content: `
          <h2>The Shift Towards Sustainable Luxury</h2>
          <p>Corporate gifting is no longer about generic branded pens or standard coffee mugs. Modern enterprises recognize that gifts reflect brand ethos and company culture. In 2026, sustainable materials such as recycled ocean plastics, FSC-certified organic bamboo, and vegan leather are dominating executive choices.</p>
          <h2>Hyper-Personalized Onboarding Welcome Kits</h2>
          <p>Remote and hybrid onboarding experiences require deliberate touchpoints. Custom welcome boxes featuring laser-debossed employee names, personalized welcome notes, and high-performance ANC audio gear significantly elevate day-one engagement.</p>
        `,
        coverImage: '/images/hero/hero-banner-main.jpg',
        category: 'Trends & Insights',
        tags: ['Corporate Gifting', 'Trends 2026', 'Welcome Kits'],
        readTime: '4 min read',
        status: 'Published',
        featured: true,
        createdAt: '2026-11-20T10:00:00Z',
      },
      {
        _id: 'blog-102',
        title: 'The Psychology of High-Impact Employee Welcome Kits',
        slug: 'psychology-of-high-impact-employee-welcome-kits',
        excerpt: 'How day-one onboarding gifts boost employee retention, foster company loyalty, and drive social sharing on LinkedIn.',
        content: `
          <h2>First Impressions Matter More Than Ever</h2>
          <p>The first 30 days of an employee's journey dictate their long-term commitment. Receiving a premium, unboxing-worthy welcome kit on day one creates an immediate sense of belonging and pride.</p>
        `,
        coverImage: '/images/categories/gift-boxes-hd.png',
        category: 'Employee Experience',
        tags: ['Onboarding', 'Employee Retention'],
        readTime: '5 min read',
        status: 'Published',
        featured: false,
        createdAt: '2026-11-15T12:30:00Z',
      },
      {
        _id: 'blog-103',
        title: 'Luxury Executive Hampers: How to Impress Key Clients & Partners',
        slug: 'luxury-executive-hampers-impress-key-clients',
        excerpt: 'Proven strategies for curating bespoke VIP gifting hampers that strengthen strategic B2B relationships without feeling transactional.',
        content: `
          <h2>Moving Beyond Transactional Swag</h2>
          <p>When gifting C-suite executives and enterprise clients, subtle sophistication always outperforms loud, oversized brand logos.</p>
        `,
        coverImage: '/images/products/insulated-bottle-hd.png',
        category: 'Executive Gifting',
        tags: ['Client Gifting', 'B2B Relationships'],
        readTime: '3 min read',
        status: 'Published',
        featured: false,
        createdAt: '2026-11-10T09:15:00Z',
      },
    ];
  },

  saveLocalBlogs(list) {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('revorg_blogs', JSON.stringify(list));
    } catch {}
  },
};
