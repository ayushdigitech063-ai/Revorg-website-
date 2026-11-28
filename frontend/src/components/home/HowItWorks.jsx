"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";

const steps = [
  {
    title: "Choose Your Gift",
    desc: "Explore our curated collection of luxury kits and merchandise.",
  },
  {
    title: "Personalize It",
    desc: "Add custom branding, company logo, packaging, and cards.",
  },
  {
    title: "We Deliver",
    desc: "Seamless, on-time doorstep dispatch across India.",
  },
];

// Curated gift images that cycle on the right edge
const bannerImages = [
  {
    src: "/images/categories/gift-boxes-hd.png",
    alt: "Luxury Gift Box with Silk Ribbon",
  },
  {
    src: "/images/categories/premium-combos-hd.png",
    alt: "Executive Combo Set with Insulated Bottle & Diary",
  },
  {
    src: "/images/categories/gift-hampers-hd.png",
    alt: "Premium Festive Hamper",
  },
  {
    src: "/images/categories/branded-merchandise-hd.png",
    alt: "Branded Corporate Apparel",
  },
];

export default function HowItWorks({ data, onQuoteClick }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const badge = data?.badge || "REVORG";
  const title = data?.title || "How It Works";
  const subtitle =
    data?.subtitle || "Three simple steps to curate seamless corporate gifting.";
  const displaySteps =
    data?.steps && data.steps.length > 0 ? data.steps : steps;

  // Auto-scroll images every 2.8s, pauses on hover
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % bannerImages.length);
    }, 2800);

    return () => clearInterval(timer);
  }, [isHovered]);

  const currentGift = bannerImages[activeImageIndex];

  return (
    <section className="w-full bg-[#faf6ee] py-16 lg:py-20">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <div className="h-[1px] w-8 bg-[#0b351e]/30" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#0b351e] font-sans">
              {badge}
            </span>
            <div className="h-[1px] w-8 bg-[#0b351e]/30" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#0b351e] tracking-tight mb-3">
            {title}
          </h2>

          <p className="text-xs sm:text-sm text-[#77766d] font-sans font-normal">
            {subtitle}
          </p>
        </div>

        {/* 3 Step Cards Grid with Centered Connecting Arrows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14 relative items-center">
          {displaySteps.map((step, idx) => {
            return (
              <div
                key={step.title}
                className="relative flex flex-col items-center justify-center text-center p-8 sm:p-10 min-h-[190px] rounded-3xl bg-white border border-[#e4ddcf] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-[#0b351e]/40 transition-all duration-300 group hover:-translate-y-1"
              >
                {/* Connecting arrow badge centered exactly in the middle of gap between cards */}
                {idx < displaySteps.length - 1 && (
                  <div className="hidden md:flex absolute -right-3.5 lg:-right-4.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-[#faf6ee] border border-[#e4ddcf] items-center justify-center text-[#0b351e] shadow-sm pointer-events-none">
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  </div>
                )}

                <h3 className="text-xl sm:text-2xl text-[#0b351e] mb-2.5 font-serif font-semibold">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#77766d] leading-relaxed max-w-xs font-sans font-normal">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Compact & Centered Quote Banner with Crystal Clear White Heading */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#0b351e] text-[#faf6ee] rounded-3xl shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-stretch justify-between">
            {/* Left side: Clean content with prominent white heading */}
            <div className="p-6 sm:p-7 md:p-8 flex flex-col justify-center max-w-lg">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c5b99f] font-sans">
                Ready to elevate your brand?
              </span>
              <h3 className="text-lg sm:text-xl md:text-2xl !text-white mt-1 mb-1.5 leading-snug font-serif font-semibold">
                Get a Quote for Your Corporate Gifting Needs
              </h3>
              <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
                Tell us what you need, and we'll get back to you with custom mockups within 4 hours.
              </p>
            </div>

            {/* Right side: Full-height image covering top and bottom edge */}
            <div
              className="relative w-full sm:w-56 md:w-64 self-stretch min-h-[140px] cursor-pointer overflow-hidden group shrink-0"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={onQuoteClick}
            >
              <Image
                key={currentGift.src}
                src={currentGift.src}
                alt={currentGift.alt}
                title={currentGift.alt}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-108 animate-in fade-in"
              />

              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/55 transition-all duration-300" />

              <div
                className={`absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 z-10 transition-opacity duration-200 ${
                  isHovered ? "opacity-0" : "opacity-100"
                }`}
              >
                {bannerImages.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeImageIndex === idx ? "w-4 bg-white" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <div
                className={`absolute inset-0 flex items-center justify-center z-20 px-3 transition-all duration-300 transform ${
                  isHovered
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-90 pointer-events-none"
                }`}
              >
                <span className="inline-flex items-center gap-2 bg-[#c5b99f] text-[#0b351e] font-semibold text-xs px-4 py-2 rounded-full shadow-2xl hover:bg-white transition-all transform active:scale-95 whitespace-nowrap font-sans">
                  <span>Get a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
