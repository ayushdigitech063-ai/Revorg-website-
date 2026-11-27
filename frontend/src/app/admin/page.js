"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function AdminRootRedirect() {
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (isAuthenticated) {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/admin/login");
      }
    }
  }, [isAuthenticated, loading, router]);

  return (
    <div className="min-h-screen bg-[#F8F3E9] flex items-center justify-center p-6">
      <div className="w-8 h-8 border-3 border-[#103B25] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
