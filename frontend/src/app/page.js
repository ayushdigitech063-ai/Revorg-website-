"use client";

import { useState, useEffect } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularProducts from "@/components/home/PopularProducts";
import TrustedBrands from "@/components/home/TrustedBrands";
import HowItWorks from "@/components/home/HowItWorks";
import FAQSection from "@/components/home/FAQSection";
import QuoteSection from "@/components/home/QuoteSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/layout/Footer";
import QuoteModal from "@/components/common/QuoteModal";
import { X, Play } from "lucide-react";
import { homepageService } from "@/services/homepageService";

export default function HomePage() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState(null);
  const [homeData, setHomeData] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const data = await homepageService.getPublicContent();
        if (data) {
          setHomeData(data);
        }
      } catch (e) {
        console.error("Failed to load dynamic homepage data:", e);
      }
    };
    fetchContent();
  }, []);

  const handleQuoteClick = (product = null) => {
    setSelectedProductForQuote(product);
    setQuoteModalOpen(true);
  };

  const handleExploreClick = () => {
    const el = document.getElementById("categories");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      {/* 1. Announcement Bar at the very top */}
      <TopBar />

      {/* 2. Main Navigation Bar - Positioned cleanly right below Top Announcement Bar */}
      <Navbar onQuoteClick={handleQuoteClick} />

      {/* 3. Hero Section with Background Image */}
      <HeroSection
        data={homeData?.hero}
        onWatchVideo={() => setVideoModalOpen(true)}
        onExplore={handleExploreClick}
      />

      <main className="grow">
        {/* 4. Our Gifting Categories */}
        <CategoriesSection />

        {/* 5. Why Choose REVORG */}
        <WhyChooseUs
          data={homeData?.whyChooseUs}
          onLearnMore={handleQuoteClick}
        />

        {/* 6. Popular Products */}
        <PopularProducts onQuoteClick={(product) => handleQuoteClick(product)} />

        {/* 7. Trusted by Leading Brands */}
        <TrustedBrands />

        {/* 8. How It Works */}
        <HowItWorks
          data={homeData?.howItWorks}
          onQuoteClick={handleQuoteClick}
        />

        {/* 9. FAQs Section */}
        <FAQSection data={homeData?.faqs} />

        {/* 10. Get a Quote */}
        <QuoteSection data={homeData?.ctaSection} />

        {/* 11. Newsletter */}
        <NewsletterSection />
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* Quote Form Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => {
          setQuoteModalOpen(false);
          setSelectedProductForQuote(null);
        }}
        initialProduct={selectedProductForQuote?.name || ""}
      />

      {/* Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="relative w-full max-w-3xl bg-[#0b351e] rounded-2xl overflow-hidden shadow-2xl border border-white/20 p-6 text-white text-center">
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-white/80 hover:text-white z-10 cursor-pointer"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>

            {homeData?.hero?.videoUrl ? (
              <div className="w-full aspect-video rounded-xl overflow-hidden bg-black mt-2">
                <video
                  src={homeData.hero.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="py-12 px-4 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#145a32] flex items-center justify-center text-[#c5b99f] mb-4 shadow-lg">
                  <Play className="w-8 h-8 fill-[#c5b99f] ml-1" />
                </div>
                <h3 className="text-xl md:text-2xl font-serif text-white">
                  REVORG: The Art of Corporate Gifting
                </h3>
                <p className="text-xs md:text-sm text-white/70 max-w-md mt-2 font-sans">
                  Experience how we curate, personalize, and package luxury corporate gifting kits that elevate brand presence across India.
                </p>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="mt-6 text-xs px-5 py-2 rounded-full bg-[#c5b99f] text-[#0b351e] font-semibold hover:bg-[#d8cdb5] cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
