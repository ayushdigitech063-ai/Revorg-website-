"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function HeroSection({ data, onWatchVideo, onExplore }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const badge = data?.badge || "Corporate Gifting Solutions";
  const titleLine1 = data?.titleLine1 || "Gifts That Make";
  const titleLine2 = data?.titleLine2 || "Your Brand";
  const titleHighlight = data?.titleHighlight || "Unforgettable.";
  const description =
    data?.description ||
    "Thoughtfully curated corporate gifts, employee welcome kits and branded merchandise that bring people and brands closer.";
  const exploreBtnText = data?.exploreBtnText || "Explore Our Collection";
  const exploreBtnLink = data?.exploreBtnLink || "#categories";
  const videoBtnText = data?.videoBtnText || "Watch Video";
  const bannerImage = data?.bannerImage || "/images/hero/hero-banner-main.jpg";

  return (
    <div className="relative w-full min-h-[660px] lg:min-h-[720px] flex items-center overflow-hidden">
      {/* 1. Full High-Resolution Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bannerImage}
          alt="REVORG Corporate Gifting Showcase"
          title="REVORG Corporate Gifting Showcase"
          fill
          priority
          className="object-cover object-right lg:object-center"
        />

        {/* 2. Soft Cream / Off-White gradient overlay on left for typography readability */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-[58%] bg-gradient-to-r from-[#faf6ee]/95 via-[#faf6ee]/80 to-transparent backdrop-blur-[2px]" />
      </div>

      <Container className="relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headline, Description & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start max-w-xl">
            {/* Eyebrow badge */}
            <span className="text-[11px] md:text-xs font-semibold tracking-[0.2em] uppercase text-[#0b351e] mb-3 inline-block bg-[#0b351e]/5 px-3.5 py-1.5 rounded-full border border-[#0b351e]/10 font-sans">
              {badge}
            </span>

            {/* Unified Master H1 Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] text-[#0b351e] leading-[1.08] mb-5 font-semibold">
              {titleLine1} <br />
              {titleLine2} <br />
              <span className="italic font-normal">{titleHighlight}</span>
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-sm md:text-base text-[#17251b]/80 max-w-md mb-8 leading-relaxed font-sans font-normal">
              {description}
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

            {/* Slide Indicators: 01 - 02 - 03 */}
            <div className="flex items-center gap-3 text-xs font-mono text-[#0b351e]/70">
              <button
                type="button"
                onClick={() => setActiveSlide(0)}
                className={`transition-all font-semibold ${
                  activeSlide === 0
                    ? "text-[#0b351e] border-b-2 border-[#0b351e] pb-0.5"
                    : "hover:text-[#0b351e]"
                }`}
              >
                01
              </button>
              <span className="text-xs text-[#c5b99f]">—</span>
              <button
                type="button"
                onClick={() => setActiveSlide(1)}
                className={`transition-all ${
                  activeSlide === 1
                    ? "text-[#0b351e] font-semibold border-b-2 border-[#0b351e] pb-0.5"
                    : "hover:text-[#0b351e]"
                }`}
              >
                02
              </button>
              <span className="text-xs text-[#c5b99f]">—</span>
              <button
                type="button"
                onClick={() => setActiveSlide(2)}
                className={`transition-all ${
                  activeSlide === 2
                    ? "text-[#0b351e] font-semibold border-b-2 border-[#0b351e] pb-0.5"
                    : "hover:text-[#0b351e]"
                }`}
              >
                03
              </button>
            </div>
          </div>

          {/* Right Column: High-res gift box visibility */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />
        </div>
      </Container>
    </div>
  );
}
