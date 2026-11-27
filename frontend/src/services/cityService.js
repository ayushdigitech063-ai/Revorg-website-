import { apiFetch } from './apiClient';
import { initialCities } from '@/data/cities';

export const cityService = {
  async getCities() {
    try {
      const res = await apiFetch('/cities');
      if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch {
      // Fallback to local
    }
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('revorg_admin_cities');
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {}
      }
    }
    return initialCities;
  },

  async getCityBySlug(slug) {
    const list = await this.getCities();
    return list.find((c) => c.slug.toLowerCase() === slug.toLowerCase()) || null;
  },

  async addCity(cityData) {
    try {
      const res = await apiFetch('/cities', {
        method: 'POST',
        body: JSON.stringify(cityData),
      });
      if (res?.success) return res.data;
    } catch {}

    // Fallback store in localStorage
    const current = await this.getCities();
    const newEntry = {
      id: `city-${Date.now()}`,
      ...cityData,
      slug: cityData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      hubAreas: typeof cityData.hubAreas === 'string' ? cityData.hubAreas.split(',').map((s) => s.trim()) : cityData.hubAreas,
      status: 'Active',
    };
    const updated = [...current, newEntry];
    if (typeof window !== 'undefined') {
      localStorage.setItem('revorg_admin_cities', JSON.stringify(updated));
    }
    return newEntry;
  },

  async deleteCity(id) {
    try {
      await apiFetch(`/cities/${id}`, { method: 'DELETE' });
    } catch {}

    const current = await this.getCities();
    const updated = current.filter((c) => c.id !== id && c._id !== id);
    if (typeof window !== 'undefined') {
      localStorage.setItem('revorg_admin_cities', JSON.stringify(updated));
    }
    return true;
  },

  async updateCitySeo(id, seoData) {
    try {
      const res = await apiFetch(`/cities/${id}/seo`, {
        method: 'PUT',
        body: JSON.stringify(seoData),
      });
      if (res?.success) return res.data;
    } catch (err) {
      console.error('Error updating SEO in backend:', err);
    }

    const current = await this.getCities();
    const updated = current.map((c) => {
      if (c.id === id || c._id === id || c.slug === id) {
        return {
          ...c,
          ...seoData,
          seo: { ...c.seo, ...seoData.seo },
        };
      }
      return c;
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('revorg_admin_cities', JSON.stringify(updated));
    }
    return updated.find((c) => c.id === id || c._id === id || c.slug === id);
  },
};
