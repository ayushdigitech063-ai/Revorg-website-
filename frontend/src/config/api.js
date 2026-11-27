const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export const API_ENDPOINTS = {
  PRODUCTS: `${API_BASE_URL}/api/products`,
  CATEGORIES: `${API_BASE_URL}/api/categories`,
  ENQUIRIES: `${API_BASE_URL}/api/enquiries`,
  NEWSLETTER: `${API_BASE_URL}/api/newsletter`,
};

export default API_BASE_URL;
