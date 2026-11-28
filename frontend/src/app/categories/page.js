"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import QuoteModal from "@/components/common/QuoteModal";
import { ArrowRight, Gift, PackageCheck, Wine, Star, Shirt, CalendarCheck, Sparkles, Filter } from "lucide-react";
import { categories as fallbackCategories } from "@/data/categories";
import { categoryService } from "@/services/categoryService";

const iconMap = {
  Gift,
  PackageCheck,
  Wine,
  Star,
  Shirt,
  CalendarCheck,
};

export default function CategoriesPage() {
  const [categoriesList, setCategoriesList] = useState(fallbackCategories);
  const [loading, setLoading] = useState(true);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const live = await categoryService.getCategories();
        if (live && live.length > 0) {
          // Format live categories from MongoDB Atlas
          const formatted = live.map((c) => ({
            id: c._id || c.slug || c.name.toLowerCase().replace(/\s+/g, "-"),
            title: c.name,
            subtitle: c.description || "Curated bespoke corporate gifting collection.",
            icon: c.icon || "Gift",
            image: c.image || "/images/categories/gift-boxes-hd.png",
            href: `/products?category=${encodeURIComponent(c.name)}`,
            count: c.productCount || 0,
          }));
          setCategoriesList(formatted);
        }
      } catch (err) {
        console.error("Error fetching live categories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar onQuoteClick={() => setQuoteModalOpen(true)} />

      <main className="grow">
        {/* Hero Header for Categories */}
        <div className="relative bg-[#0b351e] text-white py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c5b99f_1px,transparent_1px)] [background-size:16px_16px]" />
          <Container className="relative z-10 text-center max-w-3xl mx-auto">
            <span className="text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-[#c5b99f] mb-3 inline-block bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
              REVORG Collections
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-white mb-4 tracking-tight">
              All Gifting Categories
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              Explore our comprehensive range of luxury employee onboarding kits, executive gifts, and bespoke branded merchandise.
            </p>
          </Container>
        </div>

        {/* Categories Grid Container */}
        <section className="py-16 lg:py-20">
          <Container>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-[#ece4d6]">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif text-[#0b351e]">
                  Browse by Collection ({categoriesList.length})
                </h2>
                <p className="text-xs text-[#77766d] mt-0.5">
                  Click on any category to view all custom branding products inside.
                </p>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-[#0b351e] text-white hover:bg-[#145a32] transition-colors shadow-xs"
              >
                <span>View All Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Grid of Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoriesList.map((cat) => {
                const IconComponent = iconMap[cat.icon] || Gift;
                return (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    className="group flex flex-col bg-white rounded-3xl border border-[#ece4d6] overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    {/* Category Image Cover */}
                    <div className="relative aspect-[16/10] w-full bg-[#f4eee4] overflow-hidden">
                      <Image
                        src={cat.image || "/images/categories/gift-boxes-hd.png"}
                        alt={cat.title}
                        title={cat.title}
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-semibold text-[#0b351e] shadow-xs">
                        Corporate Ready
                      </div>
                    </div>

                    {/* Category Info */}
                    <div className="p-6 flex flex-col justify-between grow bg-white">
                      <div>
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className="w-10 h-10 rounded-xl bg-[#faf6ee] border border-[#e4ddcf] flex items-center justify-center shrink-0 text-[#0b351e] group-hover:bg-[#0b351e] group-hover:text-white transition-colors duration-200">
                            <IconComponent className="w-5 h-5 stroke-[1.75]" />
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl font-serif text-[#0b351e] group-hover:text-[#145a32] transition-colors leading-tight">
                              {cat.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-xs text-[#77766d] line-clamp-2 leading-relaxed mb-6 font-sans">
                          {cat.subtitle}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#f2ede4] flex items-center justify-between text-xs font-semibold text-[#0b351e]">
                        <span className="group-hover:translate-x-1 transition-transform">Explore Products</span>
                        <div className="w-8 h-8 rounded-full bg-[#faf6ee] border border-[#e4ddcf] text-[#0b351e] group-hover:bg-[#0b351e] group-hover:text-white flex items-center justify-center transition-colors">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Custom Quote Request Banner */}
        <section className="bg-[#f4eee4] py-16 border-t border-[#ece4d6]">
          <Container className="text-center max-w-2xl mx-auto">
            <Sparkles className="w-8 h-8 text-[#0b351e] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-serif text-[#0b351e] mb-3">
              Need a Custom Curated Collection?
            </h2>
            <p className="text-xs sm:text-sm text-[#77766d] leading-relaxed mb-6 font-sans">
              Looking for something completely custom tailored to your company's branding colors and budget? Let our team curate a bespoke presentation kit for you.
            </p>
            <button
              type="button"
              onClick={() => setQuoteModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b351e] text-white text-xs font-semibold hover:bg-[#145a32] transition-colors shadow-md cursor-pointer"
            >
              <span>Request Custom Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Container>
        </section>
      </main>

      <Footer />
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
