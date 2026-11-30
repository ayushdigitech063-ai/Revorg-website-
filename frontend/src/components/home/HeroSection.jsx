"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

// Clean hero slide default content & fallback images
const defaultSlides = [
  {
    badge: "Corporate Gifting Solutions",
    titleLine1: "Gifts That Make",
    titleLine2: "Your Brand",
    titleHighlight: "Unforgettable.",
    description:
      "Thoughtfully curated corporate gifts, employee welcome kits and branded merchandise that bring people and brands closer.",
    image: "/images/hero/hero-banner-main.jpg",
  },
  {
    badge: "Curated Welcome Kits",
    titleLine1: "Welcome New Talent",
    titleLine2: "With Premium",
    titleHighlight: "Swag Kits.",
    description:
      "Elevate your employee onboarding experience with customized apparel, notebooks, tech accessories and stationery.",
    image: "/images/hero/hero-slide-2.jpg",
  },
  {
    badge: "Premium Combos & Tech",
    titleLine1: "Inspire & Reward",
    titleLine2: "With Signature",
    titleHighlight: "Executive Combos.",
    description:
      "Smart tech hampers, insulated drinkware, wireless chargers and leather accessories crafted for valued clients and partners.",
    image: "/images/hero/hero-slide-3.jpg",
  },
  {
    badge: "Festive & Celebration Hampers",
    titleLine1: "Celebrate Milestones",
    titleLine2: "With Handcrafted",
    titleHighlight: "Luxury Hampers.",
    description:
      "Memorable Diwali, New Year and annual celebration hampers packed with artisanal delicacies, dry fruits and keepsake gifts.",
    image: "/images/hero/hero-slide-4.jpg",
  },
];

export default function HeroSection({ data, onWatchVideo, onExplore }) {
  const [activeSlide, setActiveSlide] = useState(0);

  // Compute 4 slides by taking custom data or falling back to defaults
  const customSlides = data?.slides && Array.isArray(data.slides) && data.slides.length > 0
    ? data.slides
    : [];

  const configuredSlides = [0, 1, 2, 3].map((idx) => {
    const custom = customSlides[idx] || {};
    const fallback = defaultSlides[idx] || defaultSlides[0];

    // Priority for image: custom.slides[idx].image -> data.slideImages[idx-1] (for idx>0) / data.bannerImage (for idx 0) -> fallback.image
    let slideImg = custom.image;
    if (!slideImg) {
      if (idx === 0) {
        slideImg = data?.bannerImage || fallback.image;
      } else {
        slideImg = data?.slideImages?.[idx - 1] || fallback.image;
      }
    }

    // Priority for texts: custom.slides[idx] -> (if idx === 0, top-level data fields) -> fallback
    let badge = custom.badge;
    let titleLine1 = custom.titleLine1;
    let titleLine2 = custom.titleLine2;
    let titleHighlight = custom.titleHighlight;
    let description = custom.description;

    if (idx === 0) {
      badge = badge || data?.badge || fallback.badge;
      titleLine1 = titleLine1 || data?.titleLine1 || fallback.titleLine1;
      titleLine2 = titleLine2 || data?.titleLine2 || fallback.titleLine2;
      titleHighlight = titleHighlight || data?.titleHighlight || fallback.titleHighlight;
      description = description || data?.description || fallback.description;
    } else {
      badge = badge || fallback.badge;
      titleLine1 = titleLine1 || fallback.titleLine1;
      titleLine2 = titleLine2 || fallback.titleLine2;
      titleHighlight = titleHighlight || fallback.titleHighlight;
      description = description || fallback.description;
    }

    return {
      badge,
      titleLine1,
      titleLine2,
      titleHighlight,
      description,
      image: slideImg,
    };
  });

  // Auto-play background image & content transition every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % configuredSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [configuredSlides.length]);

  const currentSlide = configuredSlides[activeSlide] || configuredSlides[0];

  const exploreBtnText = data?.exploreBtnText || "Explore Our Collection";
  const exploreBtnLink = data?.exploreBtnLink || "#categories";
  const videoBtnText = data?.videoBtnText || "Watch Video";

  return (
    <div className="relative w-full min-h-[660px] lg:min-h-[720px] flex items-center overflow-hidden bg-[#faf6ee]">
      {/* 1. Full High-Resolution Background Carousel Images */}
      {configuredSlides.map((slide, index) => (
        <div
          key={`${slide.image}-${index}`}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            activeSlide === index ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.badge || "REVORG Corporate Gifting"}
            title={slide.badge || "REVORG Corporate Gifting"}
            fill
            priority={index === 0}
            className="object-cover object-right lg:object-center"
            unoptimized={typeof slide.image === "string" && slide.image.startsWith("http")}
          />

          {/* Soft Cream / Off-White gradient overlay on left for perfect typography contrast */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-[58%] bg-gradient-to-r from-[#faf6ee]/96 via-[#faf6ee]/85 to-transparent backdrop-blur-[1px]" />
        </div>
      ))}

      <Container className="relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Dynamic Animated Content per Slide */}
          <div className="lg:col-span-7 flex flex-col items-start max-w-xl">
            {/* Eyebrow badge */}
            <span
              key={`badge-${activeSlide}`}
              className="text-[11px] md:text-xs font-semibold tracking-[0.2em] uppercase text-[#0b351e] mb-3 inline-block bg-[#0b351e]/5 px-3.5 py-1.5 rounded-full border border-[#0b351e]/10 font-sans transition-all duration-500 animate-fadeIn"
            >
              {currentSlide.badge}
            </span>

            {/* Master H1 Headline per slide */}
            <h1
              key={`h1-${activeSlide}`}
              className="text-4xl sm:text-5xl lg:text-[4rem] text-[#0b351e] leading-[1.08] mb-5 font-semibold transition-all duration-500 animate-fadeIn"
            >
              {currentSlide.titleLine1} <br />
              {currentSlide.titleLine2} <br />
              <span className="italic font-normal">{currentSlide.titleHighlight}</span>
            </h1>

            {/* Description per slide */}
            <p
              key={`desc-${activeSlide}`}
              className="text-xs sm:text-sm md:text-base text-[#17251b]/80 max-w-md mb-8 leading-relaxed font-sans font-normal transition-all duration-500 animate-fadeIn"
            >
              {currentSlide.description}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-9">
              <Button
                href={exploreBtnLink}
                variant="primary"
                size="lg"
                className="font-semibold shadow-md hover:shadow-lg font-sans"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={onExplore}
              >
                {exploreBtnText}
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="lg"
                className="bg-white/70 backdrop-blur-xs hover:bg-white border-[#0b351e]/40 font-semibold font-sans"
                icon={<Play className="w-3.5 h-3.5 fill-[#0b351e]" />}
                iconPosition="left"
                onClick={onWatchVideo}
              >
                {videoBtnText}
              </Button>
            </div>

            {/* Slide Indicators: 01 - 02 - 03 - 04 */}
            <div className="flex items-center gap-3 text-xs font-mono text-[#0b351e]/70">
              {configuredSlides.map((_, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`transition-all font-semibold cursor-pointer ${
                      activeSlide === idx
                        ? "text-[#0b351e] border-b-2 border-[#0b351e] pb-0.5"
                        : "hover:text-[#0b351e] text-[#77766d]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                  {idx < configuredSlides.length - 1 && (
                    <span className="text-xs text-[#c5b99f]">—</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive slide switch controls */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-end h-full self-end pb-4">
            <div className="flex items-center gap-2 bg-white/70 backdrop-blur-md p-1.5 rounded-2xl border border-[#e4ddcf] shadow-sm">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + configuredSlides.length) % configuredSlides.length
                  )
                }
                className="w-8 h-8 rounded-xl bg-white hover:bg-[#0b351e] hover:text-white text-[#0b351e] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % configuredSlides.length)
                }
                className="w-8 h-8 rounded-xl bg-white hover:bg-[#0b351e] hover:text-white text-[#0b351e] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
