import Link from "next/link";
import { Heart } from "lucide-react";
import Container from "@/components/common/Container";
import BrandLogo from "@/components/layout/BrandLogo";
import { LinkedinIcon, InstagramIcon, YoutubeIcon, FacebookIcon } from "@/components/common/SocialIcons";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0b351e] text-[#faf6ee] pt-14 pb-8 border-t border-[#145a32]">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="light" width={180} height={45} />
            <p className="text-xs text-white/70 max-w-sm leading-relaxed font-sans">
              REVORG delivers thoughtfully designed corporate gifting, customized employee welcome kits, and premium branded merchandise that strengthen lasting relationships.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/90 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-sans">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Corporate Gifts</Link></li>
              <li><Link href="/categories" className="hover:text-white transition-colors">Welcome Kits</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Branded Merchandise</Link></li>
              <li><Link href="/our-story" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/90 mb-4">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-sans">
              <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link href="/return-policy" className="hover:text-white transition-colors">Return Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/90 mb-4">
              Follow Us
            </h4>
            <div className="flex items-center gap-3 text-white/80">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="LinkedIn">
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram">
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="YouTube">
                <YoutubeIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Facebook">
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Pan-India Regional Locations / SEO Links */}
        <div className="py-6 border-b border-white/10 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#ecd8b0]">
              Serving Across Major Business Hubs:
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-white/70">
              <Link href="/corporate-gifting/gurgaon" className="hover:text-[#ecd8b0] transition-colors">Corporate Gifts Gurgaon</Link>
              <span className="text-white/20">•</span>
              <Link href="/corporate-gifting/noida" className="hover:text-[#ecd8b0] transition-colors">Corporate Gifts Noida</Link>
              <span className="text-white/20">•</span>
              <Link href="/corporate-gifting/delhi" className="hover:text-[#ecd8b0] transition-colors">Corporate Gifts Delhi NCR</Link>
              <span className="text-white/20">•</span>
              <Link href="/corporate-gifting/faridabad" className="hover:text-[#ecd8b0] transition-colors">Corporate Gifts Faridabad</Link>
              <span className="text-white/20">•</span>
              <Link href="/corporate-gifting/bangalore" className="hover:text-[#ecd8b0] transition-colors">Corporate Gifts Bangalore</Link>
              <span className="text-white/20">•</span>
              <Link href="/corporate-gifting/mumbai" className="hover:text-[#ecd8b0] transition-colors">Corporate Gifts Mumbai</Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/60 font-sans gap-4">
          <p>© 2026 REVORG. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>for Brands</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
