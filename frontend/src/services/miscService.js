import { apiFetch } from "./apiClient";

export const miscService = {
  // Brands
  async getBrands() {
    const res = await apiFetch("/brands");
    return res?.data || [];
  },
  async createBrand(brandData) {
    const res = await apiFetch("/brands", {
      method: "POST",
      body: JSON.stringify(brandData),
    });
    return res?.data;
  },
  async deleteBrand(id) {
    const res = await apiFetch(`/brands/${id}`, {
      method: "DELETE",
    });
    return res?.data;
  },

  // Testimonials
  async getTestimonials() {
    const res = await apiFetch("/testimonials");
    return res?.data || [];
  },
  async createTestimonial(testimonialData) {
    const res = await apiFetch("/testimonials", {
      method: "POST",
      body: JSON.stringify(testimonialData),
    });
    return res?.data;
  },
  async deleteTestimonial(id) {
    const res = await apiFetch(`/testimonials/${id}`, {
      method: "DELETE",
    });
    return res?.data;
  },
};

export default miscService;
