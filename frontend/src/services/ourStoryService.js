import { apiFetch } from "./apiClient";

export const ourStoryService = {
  // Public endpoint
  async getPublicContent() {
    const res = await apiFetch("/our-story/public");
    return res?.data;
  },

  // Admin endpoints
  async getAdminContent() {
    const res = await apiFetch("/our-story");
    return res?.data;
  },

  async updateContent(data) {
    const res = await apiFetch("/our-story", {
      method: "PUT",
      body: JSON.stringify(data),
    });
    return res?.data;
  },
};

export default ourStoryService;
