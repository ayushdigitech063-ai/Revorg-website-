import { apiFetch } from "./apiClient";

export const contactInfoService = {
  // Public endpoint
  async getPublicContent() {
    const res = await apiFetch("/contact-info/public");
    return res?.data;
  },

  // Admin endpoints
  async getAdminContent() {
    const res = await apiFetch("/contact-info");
    return res?.data;
  },

  async updateContent(data) {
    const res = await apiFetch("/contact-info", {
      method: "PUT",
      body: JSON.stringify(data),
    });
    return res?.data;
  },
};

export default contactInfoService;
