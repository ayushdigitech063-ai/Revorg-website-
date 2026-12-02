import { apiFetch } from "./apiClient";

export const uploadService = {
  /**
   * Upload an image file directly to Cloudinary via backend API
   * @param {File} file
   * @returns {Promise<{url: string, public_id: string}>}
   */
  async uploadImage(file) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await apiFetch("/upload", {
      method: "POST",
      body: formData,
    });

    return res?.data;
  },

  /**
   * Upload a video file directly to Cloudinary via backend API
   * @param {File} file
   * @returns {Promise<{url: string, public_id: string}>}
   */
  async uploadVideo(file) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await apiFetch("/upload", {
      method: "POST",
      body: formData,
    });

    return res?.data;
  },
};

export default uploadService;
