"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

/**
 * Route protection guard for the Demo Admin Panel.
 * NOTE: This is client-side gatekeeping for demo purposes only.
 * Production security requires server-side middleware and cryptographic JWT checks.
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/admin/login");
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F3E9] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-10 h-10 border-3 border-[#103B25] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs uppercase tracking-widest text-[#103B25] font-semibold">
            Authenticating REVORG Admin...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return children;
}
