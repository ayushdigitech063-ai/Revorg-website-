import { apiFetch } from './apiClient';

const AUTH_STORAGE_KEY = 'revorg_admin_auth';
const TOKEN_STORAGE_KEY = 'revorg_admin_token';

export const authService = {
  /**
   * Synchronously retrieve current local session
   */
  getCurrentSession() {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) return null;
    try {
      const user = JSON.parse(stored);
      const token = localStorage.getItem(TOKEN_STORAGE_KEY) || sessionStorage.getItem(TOKEN_STORAGE_KEY);
      return { user, token };
    } catch {
      return null;
    }
  },

  /**
   * Login Admin via Backend API with graceful mock fallback
   */
  async login(email, password, remember = false) {
    try {
      const response = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      if (response && response.success && response.data) {
        const { admin, token } = response.data;
        if (typeof window !== 'undefined') {
          if (remember) {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(admin));
            if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
          } else {
            sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(admin));
            if (token) sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
          }
        }
        return { success: true, admin, token, session: { user: admin, token } };
      }
    } catch (apiError) {
      console.warn('[authService] API login failed or backend offline. Checking demo credentials.', apiError.message);

      // Fallback demo credentials
      if (email === 'admin@revorg.com' && password === 'admin123@REVORG') {
        const mockAdmin = {
          id: 'admin_demo_01',
          name: 'REVORG Master Admin',
          email: 'admin@revorg.com',
          role: 'superadmin',
        };
        const mockToken = 'mock_jwt_revorg_demo_session';

        if (typeof window !== 'undefined') {
          if (remember) {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mockAdmin));
            localStorage.setItem(TOKEN_STORAGE_KEY, mockToken);
          } else {
            sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mockAdmin));
            sessionStorage.setItem(TOKEN_STORAGE_KEY, mockToken);
          }
        }
        return { success: true, admin: mockAdmin, token: mockToken, session: { user: mockAdmin, token: mockToken } };
      }

      throw new Error(apiError.message || 'Invalid credentials');
    }
  },

  /**
   * Verify session with backend /auth/me or local session
   */
  async getCurrentUser() {
    if (typeof window === 'undefined') return null;

    try {
      const res = await apiFetch('/auth/me');
      if (res?.success && res.data?.admin) {
        return res.data.admin;
      }
    } catch (err) {
      // Backend offline or token expired, check local storage
    }

    const stored = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) return null;

    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  },

  /**
   * Logout Admin
   */
  async logout() {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch (e) {
      // Backend offline or error, proceed to clear local
    }

    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  },
};
