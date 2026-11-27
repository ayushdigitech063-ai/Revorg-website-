"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  PackageCheck,
  Gift,
  HelpCircle,
  ChevronDown,
  Building2,
  CheckCircle2,
  Palette,
  Layers,
  Wine,
  Star,
  Shirt,
  CalendarCheck,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import QuoteModal from "@/components/common/QuoteModal";
import { products as defaultProducts } from "@/data/products";
import { categories as defaultCategories } from "@/data/categories";
import { cityService } from "@/services/cityService";
import { productService } from "@/services/productService";
import { categoryService } from "@/services/categoryService";

const categoryIconMap = {
  all: Layers,
  "welcome-kits": PackageCheck,
  "executive-kits": Wine,
  drinkware: Gift,
  "tech-gadgets": Star,
  "branded-merchandise": Shirt,
  "festive-hampers": CalendarCheck,
};

export default function CityPageClient({ citySlug, initialCity }) {
  const [city, setCity] = useState(initialCity);
  const [productsList, setProductsList] = useState(defaultProducts);
  const [categoriesList, setCategoriesList] = useState(defaultCategories);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    // 1. Fetch live city details
    cityService.getCityBySlug(citySlug).then((data) => {
      if (data) setCity(data);
    });

    // 2. Fetch live products and categories from MongoDB Atlas
    Promise.all([
      productService.getProducts().catch(() => []),
      categoryService.getCategories().catch(() => []),
    ]).then(([liveProducts, liveCategories]) => {
      if (Array.isArray(liveProducts) && liveProducts.length > 0) {
        setProductsList(liveProducts);
      }
      if (Array.isArray(liveCategories) && liveCategories.length > 0) {
        // Map Atlas categories to match expected format
        const formattedCats = [
          { id: "all", title: "All Gifts", slug: "all", image: "/images/categories/gift-boxes-hd.png" },
          ...liveCategories.map((c) => ({
            id: c.slug || c.name.toLowerCase().replace(/\s+/g, "-"),
            title: c.name,
            subtitle: c.description || "Curated enterprise collection",
            slug: c.slug || c.name.toLowerCase().replace(/\s+/g, "-"),
            image: c.image || "/images/categories/gift-boxes-hd.png",
          })),
        ];
        setCategoriesList(formattedCats);
      }
    });
  }, [citySlug]);

  const handleOpenQuote = (product = null) => {
    setSelectedProduct(product);
    setQuoteModalOpen(true);
  };

  // Filter products directly on this page based on selected category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return productsList;
    const catObj = categoriesList.find((c) => c.id === selectedCategory || c.slug === selectedCategory);
    if (!catObj) return productsList;
    return productsList.filter(
      (p) => (p.category || "").toLowerCase() === catObj.title.toLowerCase()
    );
  }, [selectedCategory, productsList, categoriesList]);

  // Smart dynamic FAQs personalized to this specific city (falls back to default if no custom SEO FAQs)
  const cityFaqs = useMemo(() => {
    if (city?.seo?.faqs && Array.isArray(city.seo.faqs) && city.seo.faqs.length > 0) {
      return city.seo.faqs;
    }
    return [
      {
        q: `Do you deliver employee welcome kits directly to corporate offices in ${city.name}?`,
        a: `Yes! REVORG specializes in direct doorstep delivery across ${city.name}. We frequently deliver to ${
          city.hubAreas && city.hubAreas.length > 0 ? city.hubAreas.join(", ") : "major corporate tech hubs"
        }, as well as individual remote employee residences with tamper-evident packaging.`,
      },
      {
        q: `What is the delivery turnaround time for bulk corporate gifting in ${city.name}?`,
        a: `For pre-curated catalog kits, delivery in ${city.name} is completed within ${
          city.deliveryDays || "24 to 48 hours"
        }. For 100% custom-molded items or laser-debossed leather merchandise, our turnaround is approximately 3 to 5 business days.`,
      },
      {
        q: `Can our HR team inspect physical sample boxes in ${city.name} before placing an order?`,
        a: `Absolutely. We dispatch pre-production sample boxes directly to your ${city.name} corporate office so your committee can evaluate material finish, color accuracy, and gift box luxury before mass production.`,
      },
      {
        q: `What is the Minimum Order Quantity (MOQ) for corporate gifts in ${city.name}?`,
        a: `Our standard MOQs start at just 25 units for executive hampers and welcome kits, and 50 units for customized drinkware and branded stationery, making REVORG accessible for both fast-growing startups and large enterprises in ${city.name}.`,
      },
    ];
  }, [city]);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#17251b] flex flex-col font-sans selection:bg-[#0b351e] selection:text-white">
      <TopBar />
      <Navbar onQuoteClick={() => handleOpenQuote()} />

      <main className="flex-1 pb-24">
        {/* City Hero Section */}
        <section className="relative bg-[#092918] text-white py-14 md:py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d6c9af_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <Container className="relative z-10 max-w-4xl mx-auto text-center">
            {/* Location pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#14442a] text-[#ecd8b0] border border-[#d6c9af]/30 mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#ecd8b0]" />
              Serving {city.name} & Regional Hubs
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#fbf9f4] mb-4 leading-tight">
              Corporate Gifting & Welcome Kits in <span className="text-[#ecd8b0] underline decoration-[#ecd8b0]/40 decoration-wavy underline-offset-8">{city.name}</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#cbd8ce] max-w-2xl mx-auto leading-relaxed mb-6">
              {city.tagline || `Elevate your workplace culture with design-first corporate merchandise, executive leadership hampers, and automated employee onboarding kits delivered across ${city.name}.`}
            </p>

            {/* Compact Hubs Covered Pill Row (Chota & Sleek) */}
            {city.hubAreas && city.hubAreas.length > 0 && (
              <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-[#123e25]/70 border border-white/10 rounded-full px-4 py-2 max-w-2xl mx-auto mb-8 shadow-xs">
                <span className="text-[11px] font-semibold text-[#ecd8b0] uppercase tracking-wider shrink-0 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-[#ecd8b0]" /> Hubs:
                </span>
                <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#faf6ee]">
                  {city.hubAreas.map((area, idx) => (
                    <span
                      key={idx}
                      className="bg-white/10 px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                variant="primary"
                onClick={() => handleOpenQuote()}
                className="!bg-[#ecd8b0] !text-[#0b351e] hover:!bg-white font-semibold !px-6 !py-3 shadow-lg w-full sm:w-auto text-xs sm:text-sm"
              >
                Request Quote for {city.name} <ArrowRight className="w-4 h-4 ml-1.5 inline" />
              </Button>
              <Link
                href="/products"
                className="px-5 py-3 text-xs sm:text-sm font-semibold rounded-full border border-white/30 text-white hover:bg-white/10 transition-colors w-full sm:w-auto text-center"
              >
                View Full Catalog
              </Link>
            </div>

            {/* Delivery Highlights */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left border-t border-white/15 pt-6">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ecd8b0] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Timeline</div>
                  <div className="text-[11px] text-[#cbd8ce]">{city.deliveryDays || "24-48 Hours"}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#ecd8b0] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Doorstep Delivery</div>
                  <div className="text-[11px] text-[#cbd8ce]">Office & Remote</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#ecd8b0] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Custom Branding</div>
                  <div className="text-[11px] text-[#cbd8ce]">Laser & Debossing</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#ecd8b0] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Sample Approval</div>
                  <div className="text-[11px] text-[#cbd8ce]">Pre-order Dispatch</div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* SECTION 1: IN-PAGE INTERACTIVE CATEGORY FILTER CARDS */}
        <section className="py-12 bg-[#faf8f5]">
          <Container>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0b351e] bg-[#0b351e]/10 px-3 py-1 rounded-full">
                Interactive Catalog
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#17251b] mt-3 mb-1.5">
                Select Category to View Products in {city.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#77766d]">
                Click any category card below to filter the products right here without leaving the page.
              </p>
            </div>

            {/* 4 Interactive Category Cards (Filters Products In-Place) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-10">
              {categoriesList.filter((x) => x.id !== "all").slice(0, 4).map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const IconComponent = categoryIconMap[cat.id] || Gift;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(isSelected ? "all" : cat.id);
                    }}
                    className={`text-center p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col items-center justify-between ${
                      isSelected
                        ? "bg-[#0b351e] text-white border-[#0b351e] shadow-xl scale-[1.02]"
                        : "bg-white text-[#17251b] border-[#e4ddcf] hover:border-[#0b351e]/50 hover:shadow-md"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 transition-colors ${
                        isSelected
                          ? "bg-white/20 text-[#ecd8b0]"
                          : "bg-[#faf6ee] text-[#0b351e]"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <h3
                      className={`font-serif font-semibold text-sm sm:text-base ${
                        isSelected ? "text-white" : "text-[#17251b]"
                      }`}
                    >
                      {cat.title}
                    </h3>

                    <p
                      className={`text-[11px] mt-1 line-clamp-2 ${
                        isSelected ? "text-[#cbd8ce]" : "text-[#77766d]"
                      }`}
                    >
                      {cat.subtitle}
                    </p>

                    <span
                      className={`text-[10px] font-bold tracking-wider uppercase mt-3 px-2 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-[#ecd8b0] text-[#0b351e]"
                          : "bg-[#f4efe6] text-[#0b351e]"
                      }`}
                    >
                      {isSelected ? "Active Filter ✓" : "Click to View"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Category Header & Reset */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#e7e1d5] gap-2">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#0b351e]">
                  {selectedCategory === "all"
                    ? `Popular Products Ready for Dispatch in ${city.name}`
                    : `${categoriesList.find((c) => c.id === selectedCategory || c.slug === selectedCategory)?.title || selectedCategory} in ${city.name}`}
                </h3>
                <p className="text-xs text-[#77766d] mt-0.5">
                  Showing <strong className="text-[#0b351e]">{filteredProducts.length}</strong> items available for immediate bulk delivery
                </p>
              </div>

              {selectedCategory !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className="text-xs font-semibold text-[#0b351e] hover:underline cursor-pointer"
                >
                  Show all products
                </button>
              )}
            </div>

            {/* SECTION 2: PRODUCTS GRID (Clean, properly contained images) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product, idx) => (
                <div
                  key={product._id || product.id || product.slug || `city-prod-${idx}`}
                  className="bg-white rounded-2xl border border-[#e4ddcf] p-4 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Contained Image Frame */}
                  <div className="relative aspect-4/3 w-full bg-[#f4efe6] rounded-xl overflow-hidden mb-3.5 flex items-center justify-center">
                    <Image
                      src={product.image || "/images/products/insulated-bottle-hd.png"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, 25vw"
                      unoptimized={(product.image || "").startsWith("http")}
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-[#77766d] uppercase tracking-wider font-semibold mb-1">
                        <span>{product.category}</span>
                        <span>MOQ: {product.moq} pcs</span>
                      </div>
                      <h4 className="font-serif font-medium text-base text-[#17251b] group-hover:text-[#0b351e] transition-colors line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#60605a] line-clamp-2 mt-1 mb-4 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Item ID and CTA (Price replaced with Item Code) */}
                    <div className="pt-3 border-t border-[#f0eae1] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#77766d] block font-medium">Item Code</span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-[#0b351e]">
                          #{product.sku || product.code || (product._id ? product._id.slice(-6).toUpperCase() : `REV-${String(product.id || "").padStart(3, "0")}`)}
                        </span>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleOpenQuote(product)}
                        className="!px-3.5 !py-1.5 text-xs font-semibold !border-[#0b351e] !text-[#0b351e] hover:!bg-[#0b351e] hover:!text-white transition-colors"
                      >
                        Get Quote
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Dynamic City FAQs Section */}
        <section className="py-14 bg-[#f4efe6] border-y border-[#e7e1d5]">
          <Container className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0b351e] bg-[#0b351e]/10 px-3 py-1 rounded-full">
                Regional FAQ
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#17251b] mt-2.5">
                Frequently Asked Questions for {city.name} Clients
              </h2>
            </div>

            <div className="space-y-3">
              {cityFaqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#e4ddcf] overflow-hidden transition-all shadow-xs"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-medium text-[#17251b] hover:text-[#0b351e] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#77766d] transition-transform duration-200 shrink-0 ${
                          isOpen ? "rotate-180 text-[#0b351e]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#52524d] leading-relaxed border-t border-[#f4efe6]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Localized Bottom CTA Banner */}
        <section className="pt-14">
          <Container>
            <div className="bg-gradient-to-r from-[#0b351e] to-[#124227] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="max-w-xl">
                <span className="text-xs font-bold tracking-widest uppercase text-[#ecd8b0] mb-1.5 block">
                  Express Assistance in {city.name}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-2">
                  Need a tailored proposal for your {city.name} office?
                </h3>
                <p className="text-sm text-[#cbd8ce] leading-relaxed">
                  Our regional account team will prepare a customized quotation and digital 3D mockup within 4 hours.
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-3">
                <Button
                  variant="primary"
                  onClick={() => handleOpenQuote()}
                  className="!bg-[#ecd8b0] !text-[#0b351e] hover:!bg-white font-semibold !px-6 !py-3 shadow-lg"
                >
                  Contact {city.name} Team
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialProduct={selectedProduct?.name || `Custom Corporate Gifting`}
        initialCity={city?.name || citySlug || "Delhi NCR"}
      />
    </div>
  );
}
