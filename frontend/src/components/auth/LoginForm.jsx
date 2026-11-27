"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ShieldAlert, ArrowRight, ArrowLeft } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [forgotModal, setForgotModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password, rememberMe);
    setLoading(false);

    if (result.success) {
      router.push("/admin/dashboard");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#E9E1D2] relative overflow-hidden">
      {/* Decorative Brand Accent Line */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#103B25] via-[#C5B99F] to-[#103B25]" />

      {/* Back Arrow Inside Card */}
      <div className="mb-2">
        <Link
          href="/"
          className="w-8 h-8 rounded-full bg-[#F8F3E9] hover:bg-[#E9E1D2] text-[#103B25] flex items-center justify-center border border-[#E9E1D2] transition-colors"
          title="Back to Public Store"
          aria-label="Back to Public Store"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>

      {/* Header with Official REVORG Logo */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-3">
          <div className="relative h-12 w-48 sm:h-14 sm:w-56 flex items-center justify-center">
            <Image
              src="/logos/revorg-logo-dark.png"
              alt="REVORG Corporate Gifting"
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>
        <div className="inline-block px-3 py-1 rounded-full bg-[#103B25] text-[#C5B99F] text-[10px] font-semibold tracking-widest uppercase mb-2">
          SUPER ADMIN PORTAL
        </div>
        <p className="text-xs text-[#77766D] font-sans">
          Enter your authorized credentials to access the management portal
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-red-500 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
        {/* Email */}
        <div>
          <label className="block text-[11px] font-semibold text-[#17251B] mb-1.5">
            Admin Email Address
          </label>
          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-[#77766D] absolute left-3.5 pointer-events-none" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@revorg.com"
              className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#F8F3E9]/50 border border-[#E9E1D2] text-[#17251B] placeholder-[#77766D]/60 focus:outline-none focus:border-[#103B25] focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-[11px] font-semibold text-[#17251B]">
              Master Password
            </label>
            <button
              type="button"
              onClick={() => setForgotModal(true)}
              className="text-[11px] text-[#103B25] hover:underline cursor-pointer font-medium"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-[#77766D] absolute left-3.5 pointer-events-none" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#F8F3E9]/50 border border-[#E9E1D2] text-[#17251B] placeholder-[#77766D]/60 focus:outline-none focus:border-[#103B25] focus:bg-white transition-colors font-mono"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-[#77766D] hover:text-[#103B25] cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="remember"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded text-[#103B25] focus:ring-[#103B25] border-gray-300 cursor-pointer"
          />
          <label htmlFor="remember" className="text-xs text-[#77766D] cursor-pointer select-none">
            Keep me signed in on this device (7 days)
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-3 bg-[#103B25] hover:bg-[#174F32] text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:shadow-lg disabled:opacity-70 active:scale-[0.99]"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Verifying Admin Authorization...</span>
            </div>
          ) : (
            <>
              <span>Sign In to Super Admin</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Forgot Password Demo Modal */}
      {forgotModal && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-xs p-6 flex flex-col justify-center items-center text-center animate-in fade-in z-20">
          <div className="w-12 h-12 rounded-full bg-[#103B25]/10 text-[#103B25] flex items-center justify-center mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-serif text-[#103B25] font-semibold mb-2">
            Reset Password Notice
          </h4>
          <p className="text-xs text-[#77766D] max-w-xs mb-4 leading-relaxed font-sans">
            In this demo environment, credentials are statically set to:
            <br />
            <strong className="text-[#103B25]">admin@revorg.com</strong> / <strong className="text-[#103B25]">admin123@REVORG</strong>
            <br />
            Real OTP/SMTP reset will be active once backend APIs are integrated.
          </p>
          <button
            type="button"
            onClick={() => setForgotModal(false)}
            className="text-xs font-semibold px-5 py-2 rounded-full bg-[#103B25] text-white hover:bg-[#174F32] transition-colors"
          >
            Back to Sign In
          </button>
        </div>
      )}
    </div>
  );
}
