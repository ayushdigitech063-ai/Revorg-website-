import { apiFetch } from "./apiClient";

export const homepageService = {
  // Public endpoint
  async getPublicContent() {
    const res = await apiFetch("/homepage/public");
    return res?.data;
  },

  // Admin endpoints
  async getAdminContent() {
    const res = await apiFetch("/homepage");
    return res?.data;
  },

  async updateContent(data) {
    const res = await apiFetch("/homepage", {
      method: "PUT",
      body: JSON.stringify(data),
    });
    return res?.data;
  },
};

export default homepageService;
