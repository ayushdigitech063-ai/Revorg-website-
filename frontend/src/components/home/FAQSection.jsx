"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const faqs = [
  {
    q: "Can we customize products with our company logo and brand colors?",
    a: "Yes, absolutely! Every item from Welcome Kits to Executive Merchandise can be personalized with your official logo via laser engraving, UV printing, embroidery, or debossing.",
  },
  {
    q: "What is the minimum order quantity (MOQ) for corporate gifts?",
    a: "Our standard minimum order quantity starts as low as 25 to 50 units depending on the product tier, with tiered discounts for bulk orders of 100+ and 500+ units.",
  },
  {
    q: "Do you deliver to multiple employee addresses across India?",
    a: "Yes, we handle seamless pan-India direct-to-doorstep dispatch for remote employee onboarding, festive gifting, and client celebrations with real-time tracking.",
  },
  {
    q: "What is the typical turnaround time for custom branded hampers?",
    a: "Standard customized hampers typically dispatch within 5–7 business days following digital mock-up and sample approval. Express delivery options are also available.",
  },
];

export default function FAQSection({ data }) {
  const [openIdx, setOpenIdx] = useState(0);
  const displayFaqs = data && data.length > 0 ? data : faqs;

  return (
    <section id="faqs" className="w-full bg-[#faf6ee] py-16 border-t border-[#e7e0d3]">
      <Container>
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about corporate gifting with REVORG."
        />

        <div className="max-w-3xl mx-auto space-y-4">
          {displayFaqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={faq.q || index}
                className="bg-white rounded-2xl border border-[#e4ddcf] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : index)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#faf6ee]/50 transition-colors"
                >
                  <span className="text-sm md:text-base font-semibold text-[#0b351e]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#77766d] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0b351e]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-[#77766d] leading-relaxed border-t border-[#f0eadf] animate-in fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
