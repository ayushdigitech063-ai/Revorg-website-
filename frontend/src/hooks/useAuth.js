"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authService";

export function useAuth() {
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth check from session & background verify
  useEffect(() => {
    const current = authService.getCurrentSession();
    setSession(current);
    setLoading(false);

    // Optional background check with /api/auth/me
    authService.getCurrentUser().then((user) => {
      if (user) {
        setSession((prev) => ({ ...prev, user }));
      }
    }).catch(() => {});
  }, []);

  const login = useCallback(async (email, password, rememberMe) => {
    const result = await authService.login(email, password, rememberMe);
    if (result.success) {
      setSession(result.session || { user: result.admin, token: result.token });
    }
    return result;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setSession(null);
    router.push("/admin/login");
  }, [router]);

  return {
    user: session?.user || null,
    isAuthenticated: !!session,
    loading,
    login,
    logout,
  };
}
