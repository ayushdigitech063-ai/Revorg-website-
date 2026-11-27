import { apiFetch } from "./apiClient";

export const categoryService = {
  /**
   * Fetch all categories directly from live MongoDB database
   */
  async getCategories() {
    const res = await apiFetch("/categories");
    return res?.data || [];
  },

  /**
   * Create Category in MongoDB Atlas
   */
  async createCategory(categoryData) {
    const res = await apiFetch("/categories", {
      method: "POST",
      body: JSON.stringify(categoryData),
    });
    return res?.data;
  },

  /**
   * Update Category in MongoDB Atlas
   */
  async updateCategory(id, categoryData) {
    const res = await apiFetch(`/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify(categoryData),
    });
    return res?.data;
  },

  /**
   * Delete Category from MongoDB Atlas
   */
  async deleteCategory(id) {
    const res = await apiFetch(`/categories/${id}`, {
      method: "DELETE",
    });
    return res?.data;
  },
};

export default categoryService;
