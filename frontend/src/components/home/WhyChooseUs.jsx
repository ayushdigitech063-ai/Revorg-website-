"use client";

import { Gem, PenTool, Award, Truck, ShieldCheck, Headphones, ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

const features = [
  {
    icon: Gem,
    title: "Premium Quality",
  },
  {
    icon: PenTool,
    title: "Custom Branding",
  },
  {
    icon: Award,
    title: "Curated Excellence",
  },
  {
    icon: Truck,
    title: "Pan-India Delivery",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Fulfillment",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
  },
];

export default function WhyChooseUs({ data, onLearnMore }) {
  const heading = data?.heading || "Why Choose \nREVORG?";
  const description =
    data?.description ||
    "We go beyond gifting. We create lasting impressions with quality, creativity and care.";
  const ctaText = data?.ctaText || "Learn More";

  const displayFeatures =
    data?.features && data.features.length > 0
      ? data.features.map((f, i) => {
          const defaultIcon = features[i % features.length]?.icon || Gem;
          return {
            title: f.title,
            icon: defaultIcon,
          };
        })
      : features;

  return (
    <section id="why-choose-us" className="w-full bg-[#f4eee4] py-16 lg:py-20 relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading, Subtitle & Learn More Button */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left pr-0 lg:pr-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] text-[#0b351e] leading-[1.12] mb-4 whitespace-pre-line">
              {heading}
            </h2>

            <p className="text-xs sm:text-sm text-[#77766d] leading-relaxed font-sans font-normal mb-8 max-w-sm">
              {description}
            </p>

            <Button
              href="#quote"
              variant="primary"
              size="lg"
              className="px-6 py-2.5 font-semibold text-xs sm:text-sm shadow-sm font-sans"
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={onLearnMore}
            >
              {ctaText}
            </Button>
          </div>

          {/* Right Column: 2x3 Grid of Soft Raised White Rounded Feature Cards */}
          <div className="lg:col-span-8 relative">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
              {displayFeatures.map((feat) => {
                const IconComponent = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="flex flex-col items-center justify-center p-6 sm:p-7 rounded-2xl bg-[#faf6ee] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#ece4d6] hover:bg-white hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 text-center"
                  >
                    {/* Circle line icon */}
                    <div className="w-11 h-11 rounded-full border border-[#0b351e]/25 flex items-center justify-center text-[#0b351e] mb-3.5 bg-white/60">
                      <IconComponent className="w-5 h-5 stroke-[1.5]" />
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-[#17251b] tracking-wide">
                      {feat.title}
                    </h3>
                  </div>
                );
              })}
            </div>

            {/* Subtle soft sparkle motif on bottom right */}
            <div className="absolute -bottom-6 -right-6 text-[#c5b99f]/30 pointer-events-none hidden sm:block">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </svg>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
