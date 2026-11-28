const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Enterprise API client supporting fetch with credentials, JWT header, and error handling
 */
export async function apiFetch(endpoint, options = {}) {
  // If full url is passed, keep it; otherwise prepend API_BASE_URL
  const url = endpoint.startsWith('http')
    ? endpoint
    : `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  let token = null;
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('revorg_admin_token');
  }

  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  if (options.body instanceof FormData) {
    delete defaultHeaders['Content-Type'];
  }

  const config = {
    ...options,
    headers: defaultHeaders,
    credentials: options.credentials || 'include',
  };

  try {
    const response = await fetch(url, config);
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      let errorMessage = null;
      if (result?.errors) {
        if (Array.isArray(result.errors) && result.errors.length > 0) {
          errorMessage = result.errors.map((e) => e.message || e).join(', ');
        } else if (typeof result.errors === 'string') {
          errorMessage = result.errors;
        }
      }
      if (!errorMessage && result?.message) {
        errorMessage = result.message;
      }
      if (!errorMessage) {
        errorMessage = `Request failed with status ${response.status}`;
      }

      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = result;
      throw error;
    }

    return result;
  } catch (error) {
    if (!error.status) {
      error.isNetworkError = true;
      error.message = error.message || 'Cannot reach REVORG server. Check if backend is running.';
    }
    throw error;
  }
}

export const apiClient = {
  get: (endpoint, options = {}) => apiFetch(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options = {}) =>
    apiFetch(endpoint, { ...options, method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint, body, options = {}) =>
    apiFetch(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) }),
  delete: (endpoint, options = {}) => apiFetch(endpoint, { ...options, method: 'DELETE' }),
};

export default apiClient;
