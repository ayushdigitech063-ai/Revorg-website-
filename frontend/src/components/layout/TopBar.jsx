import { Gift } from "lucide-react";
import Link from "next/link";
import Container from "@/components/common/Container";
import { LinkedinIcon, InstagramIcon, YoutubeIcon, FacebookIcon } from "@/components/common/SocialIcons";

export default function TopBar() {
  return (
    <div className="w-full bg-[#0b351e] text-[#faf6ee] text-[11px] md:text-xs py-1.5 border-b border-[#145a32]">
      <Container className="flex items-center justify-between">
        {/* Left Announcement */}
        <div className="flex items-center gap-2 tracking-wide font-normal">
          <Gift className="w-3.5 h-3.5 text-[#c5b99f] shrink-0" />
          <span className="font-medium text-white/95">Premium Corporate Gifts for Your Business</span>
        </div>

        {/* Right Links & Social Icons */}
        <div className="flex items-center gap-4 text-white/80">
          <div className="hidden md:flex items-center gap-3">
            <Link href="#faqs" className="hover:text-white transition-colors">FAQs</Link>
            <span className="text-white/40">|</span>
            <Link href="#support" className="hover:text-white transition-colors">Support</Link>
          </div>

          <div className="flex items-center gap-2.5 pl-2 md:border-l md:border-white/20">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
              <InstagramIcon className="w-3.5 h-3.5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="YouTube">
              <YoutubeIcon className="w-3.5 h-3.5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
              <FacebookIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
