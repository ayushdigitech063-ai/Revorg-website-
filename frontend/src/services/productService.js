import { apiFetch } from "./apiClient";

export const productService = {
  /**
   * Fetch all products directly from live MongoDB database
   */
  async getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    const endpoint = `/products${query ? `?${query}` : ""}`;
    const res = await apiFetch(endpoint);
    return res?.data || [];
  },

  /**
   * Get single product by ID
   */
  async getProductById(id) {
    const res = await apiFetch(`/products/${id}`);
    return res?.data;
  },

  /**
   * Create Product directly in MongoDB Atlas
   */
  async createProduct(productData) {
    const res = await apiFetch("/products", {
      method: "POST",
      body: JSON.stringify(productData),
    });
    return res?.data;
  },

  /**
   * Update Product in MongoDB Atlas
   */
  async updateProduct(id, productData) {
    const res = await apiFetch(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(productData),
    });
    return res?.data;
  },

  /**
   * Delete Product permanently from MongoDB Atlas
   */
  async deleteProduct(id) {
    const res = await apiFetch(`/products/${id}`, {
      method: "DELETE",
    });
    return res?.data;
  },
};

export default productService;
