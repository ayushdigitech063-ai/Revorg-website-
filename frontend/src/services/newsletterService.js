import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const newsletterService = {
  async subscribe(email) {
    try {
      return await apiClient.post(API_ENDPOINTS.NEWSLETTER, { email });
    } catch {
      // Mock response for demo
      return { success: true, message: "Thank you for subscribing to REVORG updates!" };
    }
  },
};

export default newsletterService;
