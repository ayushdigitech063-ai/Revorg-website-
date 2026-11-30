import { apiFetch } from "./apiClient";

export const homepageService = {
  // Public endpoint with graceful fallback
  async getPublicContent() {
    try {
      const res = await apiFetch("/homepage/public");
      return res?.data;
    } catch (err) {
      // Return null quietly without breaking console or throwing TypeError
      return null;
    }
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
