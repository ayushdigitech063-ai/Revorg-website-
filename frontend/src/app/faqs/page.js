"use client";

import { useState } from "react";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import QuoteModal from "@/components/common/QuoteModal";
import { ChevronDown, HelpCircle, MessageSquareQuote, CheckCircle2, ArrowRight } from "lucide-react";

const allFaqs = [
  {
    category: "Customization & Branding",
    questions: [
      {
        q: "Can we customize products with our company logo and brand colors?",
        a: "Yes, absolutely! Every item from Welcome Kits to Executive Merchandise can be personalized with your official logo via laser engraving, UV printing, embroidery, embossing, or debossing depending on the material.",
      },
      {
        q: "Do you provide digital mockups before bulk production?",
        a: "Yes. Once you share your high-resolution logo (vector/PNG) and preferred kit items, our design team prepares a 3D digital visualization within 4 business hours for your review and approval.",
      },
      {
        q: "Can we include personalized welcome letters or branded greeting cards?",
        a: "Yes! We specialize in custom printed welcome cards, personalized employee name sleeves, wax-sealed envelopes, and tailored brochures to accompany every box.",
      },
    ],
  },
  {
    category: "Orders, MOQs & Turnaround Time",
    questions: [
      {
        q: "What is the minimum order quantity (MOQ) for corporate gifts?",
        a: "Our standard minimum order quantity starts as low as 25 to 50 units for most kits, allowing startups and small teams to order high quality merchandise. Tiered pricing discounts apply for orders above 100, 250, and 500+ units.",
      },
      {
        q: "What is the typical turnaround and delivery timeline?",
        a: "Standard customized hampers dispatch within 5–7 business days following mockup approval. For urgent events, we also offer express priority dispatch options.",
      },
      {
        q: "Can you keep our branded inventory in your warehouse and ship on demand?",
        a: "Yes. For ongoing employee onboarding, we offer dedicated warehousing and just-in-time dispatch whenever a new hire joins your team.",
      },
    ],
  },
  {
    category: "Pan-India Shipping & Logistics",
    questions: [
      {
        q: "Do you deliver to multiple employee addresses across India?",
        a: "Yes, we handle pan-India direct-to-doorstep dispatch for remote employees, regional offices, client celebrations, and event venues, backed by real-time tracking.",
      },
      {
        q: "How are products packaged to prevent damage during transit?",
        a: "All items are packed in heavy-duty rigid gift boxes with customized EVA foam inserts and bubble-protected outer shipper cartons to guarantee zero damage.",
      },
      {
        q: "Can you provide consolidated GST invoices for corporate accounting?",
        a: "Yes, all orders include 100% compliant GST tax invoices with your company's GSTIN number and complete purchase order documentation.",
      },
    ],
  },
];

export default function FAQsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [openMap, setOpenMap] = useState({ "0-0": true, "1-0": true, "2-0": true });

  const toggleFaq = (key) => {
    setOpenMap((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar onQuoteClick={() => setQuoteModalOpen(true)} />

      <main className="grow">
        {/* Hero Section */}
        <section className="relative w-full bg-[#0b351e] text-white py-18 lg:py-22 border-b border-[#145a32]">
          <Container className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#c5b99f] font-sans mb-3 inline-block">
              HELP & SUPPORT
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-xl mx-auto">
              Everything you need to know about customizing corporate gifts, minimum quantities, turnaround times, and pan-India fulfillment with REVORG.
            </p>
          </Container>
        </section>

        {/* FAQs Content */}
        <section className="py-16 sm:py-20">
          <Container>
            <div className="max-w-4xl mx-auto space-y-12">
              {allFaqs.map((cat, catIdx) => (
                <div key={cat.category} className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-serif text-[#0b351e] flex items-center gap-2.5 pb-2 border-b border-[#e4ddcf]">
                    <HelpCircle className="w-5 h-5 text-[#c5b99f]" />
                    <span>{cat.category}</span>
                  </h2>

                  <div className="space-y-3 pt-2">
                    {cat.questions.map((faq, qIdx) => {
                      const key = `${catIdx}-${qIdx}`;
                      const isOpen = !!openMap[key];
                      return (
                        <div
                          key={faq.q}
                          className="bg-white rounded-2xl border border-[#e4ddcf] overflow-hidden transition-all duration-200 shadow-xs"
                        >
                          <button
                            type="button"
                            onClick={() => toggleFaq(key)}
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
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Have more questions CTA */}
        <section className="pb-16 bg-[#faf6ee]">
          <Container>
            <div className="bg-[#f0eadf] border border-[#e4ddcf] rounded-3xl p-8 sm:p-10 text-center max-w-2xl mx-auto">
              <MessageSquareQuote className="w-10 h-10 text-[#0b351e] mx-auto mb-3" />
              <h3 className="text-xl sm:text-2xl font-serif text-[#0b351e] mb-2">
                Have a Unique Gifting Requirement?
              </h3>
              <p className="text-xs sm:text-sm text-[#77766d] font-sans max-w-md mx-auto mb-6">
                Our corporate gifting specialists are ready to help with custom budgets, tailored themes, and expedited schedules.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  variant="primary"
                  onClick={() => setQuoteModalOpen(true)}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Get a Free Quote
                </Button>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer border border-[#0b351e] text-[#0b351e] hover:bg-[#0b351e]/5 text-xs md:text-sm px-5 py-2.5"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </div>
  );
}
