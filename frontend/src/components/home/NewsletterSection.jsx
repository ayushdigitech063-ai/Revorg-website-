"use client";

import { useState } from "react";
import { Mail, ArrowRight, Check } from "lucide-react";
import Container from "@/components/common/Container";
import { newsletterService } from "@/services/newsletterService";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid work email address.");
      return;
    }

    setStatus("loading");
    try {
      const res = await newsletterService.subscribe(email);
      setStatus("success");
      setMessage(res.message || "Thank you for subscribing to REVORG!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Failed to subscribe. Please try again later.");
    }
  };

  return (
    <section className="w-full bg-[#0b351e] text-[#faf6ee] py-8 border-t border-[#145a32]">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Email icon & Heading */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#c5b99f] shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-white">
                Stay Updated
              </h3>
              <p className="text-xs text-white/70 font-sans">
                Get the latest gifting ideas, offers and more.
              </p>
            </div>
          </div>

          {/* Right: Input & Subscribe button */}
          <div className="w-full md:w-auto">
            <form onSubmit={handleSubmit} className="flex items-center gap-2 max-w-md w-full">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                disabled={status === "loading" || status === "success"}
                className="w-full sm:w-72 text-xs px-4 py-2.5 rounded-full bg-white text-[#17251b] placeholder-[#77766d] border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#c5b99f]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="shrink-0 bg-[#145a32] text-white hover:bg-[#1a7441] text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {status === "loading" ? "..." : status === "success" ? <Check className="w-3.5 h-3.5" /> : "Subscribe"}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {message && (
              <p className={`text-[11px] mt-1.5 ${status === "error" ? "text-rose-300" : "text-emerald-300"}`}>
                {message}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
