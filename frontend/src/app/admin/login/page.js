import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Admin Login – REVORG Super Admin Panel",
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#F8F3E9] flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 font-sans">
      {/* Main Login Card Area */}
      <div className="w-full flex items-center justify-center py-4">
        <LoginForm />
      </div>

      {/* Footer */}
      <div className="text-center text-[11px] text-[#77766D] pt-6 pb-2">
        &copy; 2026 REVORG Corporate Solutions Pvt Ltd. Authorized Super Admin Personnel Only.
      </div>
    </div>
  );
}
