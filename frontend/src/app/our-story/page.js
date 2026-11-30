"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import QuoteModal from "@/components/common/QuoteModal";
import { LinkedinIcon } from "@/components/common/SocialIcons";
import {
  Sparkles,
  ShieldCheck,
  Award,
  ArrowRight,
  Mail,
  Quote,
  CheckCircle2,
  Calendar,
  TrendingUp,
  Building2,
  Boxes,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { ourStoryService } from "@/services/ourStoryService";

const iconMap = {
  Sparkles,
  Boxes,
  Building2,
  TrendingUp,
  Award,
  ShieldCheck,
  Calendar,
};

export default function OurStoryPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [storyData, setStoryData] = useState(null);
  const [bioExpanded, setBioExpanded] = useState(false);

  // Progressive Milestone Timeline Steps (Fallback)
  const fallbackMilestones = [
    {
      year: "2021",
      tag: "THE GENESIS",
      title: "The Idea is Born",
      desc: "Started in a modest studio with a clear mission: replace generic, throwaway corporate swag with luxury, design-first merchandise that employees and clients genuinely cherish.",
      highlight: "First 10 Tech Startup Clients",
      iconName: "Sparkles",
    },
    {
      year: "2022",
      tag: "PAN-INDIA EXPANSION",
      title: "Doorstep Fulfillment Network",
      desc: "Built direct-to-doorstep remote onboarding logistics across 1,200+ pin codes in India, supporting the hybrid work revolution for fast-scaling enterprises.",
      highlight: "15,000+ Welcome Kits Dispatched",
      iconName: "Boxes",
    },
    {
      year: "2024",
      tag: "BESPOKE CRAFTSMANSHIP",
      title: "In-House Customization Hub",
      desc: "Expanded into high-precision laser engraving, debossing, and luxury rigid-box manufacturing, ensuring zero-defect quality and 4-hour turnaround on mockups.",
      highlight: "120+ Enterprise Partners Onboarded",
      iconName: "Building2",
    },
    {
      year: "2026",
      tag: "THE BENCHMARK",
      title: "India’s Premier Corporate Gifting Brand",
      desc: "Surpassed 50,000+ custom kits shipped, delivering sustainable luxury, tech combos, and memorable festive experiences for Fortune 500s and unicorn founders.",
      highlight: "99.4% On-Time Delivery Track Record",
      iconName: "TrendingUp",
    },
  ];

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await ourStoryService.getPublicContent();
        if (res) {
          setStoryData(res);
        }
      } catch (e) {
        console.error("Failed to load dynamic Our Story data:", e);
      }
    };
    fetchContent();
  }, []);

  // Resolving data
  const hero = storyData?.hero || {
    badge: "THE REVORG PHILOSOPHY",
    titleLine1: "More Than Merchandise.",
    titleHighlight: "We Craft Meaningful Experiences.",
    description:
      "Corporate gifting should never be an afterthought. We merge thoughtful design, bespoke branding, and flawless pan-India logistics to create moments people genuinely cherish.",
    bannerImage: "/images/hero/hero-banner-main.jpg",
    trustPills: [
      "100% Custom Tailored",
      "Curated Luxury Materials",
      "Pan-India Doorstep Delivery",
    ],
  };

  const mission = storyData?.mission || {
    tag: "OUR JOURNEY",
    title: "Why Standard Gifting Simply Isn’t Enough Anymore.",
    storyImage: "/images/hero/hero-banner-main.jpg",
    imageTag: "Est. 2021",
    imageCaption: "Elevating Corporate Gifting Across India",
    paragraphs: [
      "For years, corporate gifts were generic pens, flimsy folders, and uninspired boxes that ended up forgotten in desk drawers. We knew modern teams, ambitious founders, and enterprise leaders deserved better.",
      "REVORG was built to bridge luxury craftsmanship with seamless corporate execution. We treat every kit as a physical manifestation of your company’s values—utilitarian, beautiful, and delightfully memorable.",
      "Today, hundreds of top startups, multinational tech firms, and legacy enterprises trust us with their high-stakes welcome onboarding kits, festive celebrations, and VIP client loyalty hampers.",
    ],
    stats: [
      { value: "50K+", label: "Kits Delivered" },
      { value: "120+", label: "Corporate Clients" },
      { value: "99.4%", label: "On-Time Dispatch" },
    ],
  };

  const milestonesSection = storyData?.milestonesSection || {
    tag: "SUCCESS STORY & MILESTONES",
    title: "How REVORG Grew Step by Step",
    subtitle:
      "From our genesis in 2021 to powering gifting for top enterprises—an authentic timeline of craftsmanship and scale.",
    milestones: fallbackMilestones,
  };

  const founder = storyData?.founder || {
    tag: "FOUNDER'S NOTE & VISION",
    quote:
      "“When a gift feels truly special, the brand behind it becomes unforgettable.”",
    name: "Aarav Mehra",
    designation: "Founder & Chief Curator, REVORG",
    image: "/images/team/founder.jpg",
    email: "aarav.mehra@revorg.com",
    linkedinUrl: "https://linkedin.com",
    bioParagraphs: [
      "I started REVORG after seeing how much thought companies put into hiring great minds and winning marquee clients—yet when it came to welcoming or thanking them, they handed over mass-produced plastic pens and hollow hampers.",
      "Our mission is straightforward: build gifting collateral that people keep on their work desks for years, use with pride, and instantly associate with excellence. Every single box we seal is held to that standard.",
    ],
  };

  const ctaSection = storyData?.ctaSection || {
    title: "Ready to Create Unforgettable Gifting Moments?",
    description:
      "Speak directly with our brand gifting consultants to receive tailored mockups, catalog access, and transparent bulk pricing.",
    btnText: "Request a Custom Quote",
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar onQuoteClick={() => setQuoteModalOpen(true)} />

      <main className="grow">
        {/* 1. Hero Section - Compact Height & Vivid High-Res Background Image */}
        <section className="relative w-full bg-[#0b351e] text-white py-14 sm:py-18 lg:py-20 border-b border-[#145a32] overflow-hidden">
          {/* Vivid High-Res Background Image (clear and visible) */}
          <div className="absolute inset-0 z-0">
            <Image
              src={hero.bannerImage || "/images/hero/hero-banner-main.jpg"}
              alt="REVORG Corporate Gifting Craftsmanship"
              fill
              priority
              className="object-cover object-center scale-100"
            />
            {/* Elegant balanced overlay so the image is clearly seen while keeping text 100% readable */}
            <div className="absolute inset-0 bg-[#0b351e]/65 backdrop-brightness-75" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b351e] via-transparent to-[#0b351e]/80" />
          </div>

          <Container className="relative z-10 text-center max-w-3xl mx-auto px-4">
            {/* Elegant Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 mb-4 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5b99f]" />
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-[#faf6ee] font-sans">
                {hero.badge}
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif !text-white tracking-tight leading-snug sm:leading-tight mb-4 drop-shadow-md">
              {hero.titleLine1}<br className="hidden sm:inline" />
              <span className="italic font-normal text-[#faf6ee]"> {hero.titleHighlight}</span>
            </h1>

            {/* Clear, refined subtitle */}
            <p className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed font-sans max-w-xl mx-auto font-normal drop-shadow-xs">
              {hero.description}
            </p>

            {/* Quick Trust Highlights */}
            {hero.trustPills && hero.trustPills.length > 0 && (
              <div className="mt-7 pt-5 border-t border-white/20 max-w-xl mx-auto flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs sm:text-sm text-white font-sans">
                {hero.trustPills.map((pill, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c5b99f]" />
                    <span className="font-medium">{pill}</span>
                  </div>
                ))}
              </div>
            )}
          </Container>
        </section>

        {/* 2. The Story & Mission */}
        <section className="py-16 sm:py-20 border-b border-[#e7e0d3]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Image / Visuals */}
              <div className="lg:col-span-6 space-y-4">
                <div className="relative h-80 sm:h-96 w-full rounded-3xl overflow-hidden shadow-xl border border-[#e4ddcf]">
                  <Image
                    src={mission.storyImage || "/images/hero/hero-banner-main.jpg"}
                    alt="REVORG Curated Gifts"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c5b99f]">
                      {mission.imageTag}
                    </span>
                    <h3 className="text-xl font-serif !text-white mt-1">
                      {mission.imageCaption}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0b351e]">
                  {mission.tag}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#0b351e] leading-tight">
                  {mission.title}
                </h2>
                <div className="space-y-4 text-xs sm:text-sm text-[#77766d] leading-relaxed font-sans">
                  {mission.paragraphs && mission.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {mission.stats && mission.stats.length > 0 && (
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#e4ddcf]">
                    {mission.stats.map((st, idx) => (
                      <div key={idx}>
                        <h4 className="text-2xl sm:text-3xl font-serif text-[#0b351e] font-bold">
                          {st.value}
                        </h4>
                        <p className="text-[11px] text-[#77766d] mt-0.5">
                          {st.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* 3. Distinctive Journey Timeline with Central Line & Connecting Nodes */}
        <section className="py-20 sm:py-28 bg-[#f0eadf] border-b border-[#e2d9ca] overflow-hidden">
          <Container>
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#0b351e]">
                {milestonesSection.tag}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#0b351e] mt-2 leading-tight">
                {milestonesSection.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#77766d] mt-2.5 font-sans max-w-lg mx-auto">
                {milestonesSection.subtitle}
              </p>
            </div>

            {/* Alternating Zig-Zag Journey with Center Line */}
            <div className="relative max-w-4xl mx-auto">
              {/* Central Spine Line (Left-aligned on mobile, perfectly centered on md+) */}
              <div className="absolute top-4 bottom-8 left-6 md:left-1/2 w-0.5 bg-gradient-to-b from-[#0b351e] via-[#c5b99f] to-[#0b351e] -translate-x-1/2 z-0" />

              <div className="space-y-12 sm:space-y-16 relative z-10">
                {(milestonesSection.milestones || fallbackMilestones).map((step, idx) => {
                  const Icon = iconMap[step.iconName] || Sparkles;
                  const isEven = idx % 2 === 0;

                  return (
                    <div
                      key={step.year || idx}
                      className={`relative flex flex-col md:flex-row items-start ${
                        isEven ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      {/* Center Node Badge on the Line */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-4 z-20 flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-[#0b351e] text-[#c5b99f] border-4 border-[#f0eadf] shadow-md flex items-center justify-center font-bold text-xs tracking-wider">
                          <Icon className="w-5 h-5 text-[#faf6ee]" />
                        </div>
                      </div>

                      {/* Content Card (Takes half width on md+) */}
                      <div
                        className={`w-full md:w-[calc(50%-2.5rem)] pl-14 md:pl-0 ${
                          isEven ? "md:pr-2 md:text-right" : "md:pl-2 md:text-left"
                        }`}
                      >
                        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#e4ddcf] shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                          {/* Year Badge & Tag */}
                          <div
                            className={`flex items-center gap-2.5 mb-3 ${
                              isEven ? "md:justify-end" : "md:justify-start"
                            }`}
                          >
                            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0b351e] text-[#faf6ee] font-sans tracking-widest shadow-xs">
                              {step.year}
                            </span>
                            <span className="text-[10px] font-semibold tracking-wider uppercase text-[#c5b99f]">
                              {step.tag}
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-xl font-serif text-[#0b351e] font-semibold mb-2 leading-snug">
                            {step.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-[#77766d] leading-relaxed font-sans mb-4">
                            {step.desc}
                          </p>

                          <div
                            className={`pt-3 border-t border-[#f0eadf] flex items-center gap-1.5 text-xs font-medium text-[#0b351e] ${
                              isEven ? "md:justify-end" : "md:justify-start"
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0b351e] shrink-0" />
                            <span className="font-semibold">{step.highlight}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        {/* 4. Founder Profile & Vision */}
        <section className="py-18 sm:py-22 bg-[#faf6ee] border-b border-[#e7e0d3]">
          <Container>
            <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[#e4ddcf] shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Column: Compact Elegant Founder Image Frame */}
              <div className="lg:col-span-5 relative h-80 sm:h-96 lg:h-[430px] w-full bg-[#0b351e]/5">
                <Image
                  src={founder.image || "/images/team/founder.jpg"}
                  alt={`${founder.name} - ${founder.designation}`}
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b351e]/80 via-transparent to-transparent lg:hidden" />
                <div className="absolute bottom-4 left-4 right-4 text-white lg:hidden">
                  <h4 className="text-lg font-serif !text-white">{founder.name}</h4>
                  <p className="text-xs text-[#c5b99f]">{founder.designation}</p>
                </div>
              </div>

              {/* Right Column: Founder Story, Vision & Read More */}
              <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 space-y-4 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-[#c5b99f]">
                    <Quote className="w-5 h-5 rotate-180" />
                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0b351e] font-sans">
                      {founder.tag}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif text-[#0b351e] leading-snug font-bold">
                    {founder.quote}
                  </h3>

                  <div className="space-y-2.5 text-xs sm:text-sm text-[#77766d] leading-relaxed font-sans">
                    {founder.bioParagraphs && (
                      <>
                        {/* Always show the first paragraph */}
                        <p>{founder.bioParagraphs[0]}</p>

                        {/* Expandable remaining paragraphs with smooth transition */}
                        {bioExpanded ? (
                          <div className="space-y-2.5 animate-in fade-in duration-200">
                            {founder.bioParagraphs.slice(1).map((bio, idx) => (
                              <p key={idx}>{bio}</p>
                            ))}
                          </div>
                        ) : (
                          founder.bioParagraphs.length > 1 && (
                            <p className="line-clamp-2 text-stone-500">
                              {founder.bioParagraphs[1]}
                            </p>
                          )
                        )}

                        {/* Read More / Read Less Toggle */}
                        {founder.bioParagraphs.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setBioExpanded(!bioExpanded)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b351e] hover:text-[#145a32] pt-1 cursor-pointer underline underline-offset-4"
                          >
                            <span>{bioExpanded ? "Read Less" : "Read Full Story"}</span>
                            {bioExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Founder Details Footer */}
                <div className="pt-4 border-t border-[#e4ddcf] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-base sm:text-lg font-serif text-[#0b351e] font-bold">
                      {founder.name}
                    </h4>
                    <p className="text-xs text-[#77766d] font-sans">
                      {founder.designation}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {founder.email && (
                      <a
                        href={`mailto:${founder.email}`}
                        className="inline-flex items-center gap-1.5 text-xs text-[#0b351e] hover:text-[#145a32] bg-[#faf6ee] hover:bg-[#f0eadf] px-3.5 py-1.5 rounded-full border border-[#e4ddcf] transition-colors font-medium"
                        aria-label="Email Founder"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#0b351e]" />
                        <span>{founder.email}</span>
                      </a>
                    )}

                    {founder.linkedinUrl && (
                      <a
                        href={founder.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-8 h-8 rounded-full bg-[#0b351e] text-white flex items-center justify-center hover:bg-[#145a32] transition-colors"
                        aria-label="Founder LinkedIn Profile"
                      >
                        <LinkedinIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 5. CTA Banner */}
        <section className="py-16 bg-[#faf6ee]">
          <Container>
            <div className="bg-[#0b351e] text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl">
              <h3 className="text-2xl sm:text-3xl font-serif !text-white mb-3">
                {ctaSection.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto mb-6 font-sans">
                {ctaSection.description}
              </p>
              <Button
                variant="accent"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => setQuoteModalOpen(true)}
              >
                {ctaSection.btnText}
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </div>
  );
}
