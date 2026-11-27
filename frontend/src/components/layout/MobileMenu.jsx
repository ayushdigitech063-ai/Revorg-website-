"use client";

import { useState } from "react";
import Link from "next/link";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import Button from "@/components/common/Button";

export default function MobileMenu({ isOpen, onClose, links, onQuoteClick }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#faf6ee] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#e4ddcf]">
            <BrandLogo variant="dark" width={140} height={36} />
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#17251b] hover:text-[#0b351e]"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Items */}
          <nav className="mt-6 space-y-3">
            {links.map((link, idx) => (
              <div key={link.name} className="border-b border-[#e4ddcf]/50 pb-2">
                <div className="flex items-center justify-between">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="text-sm font-medium text-[#17251b] hover:text-[#0b351e]"
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIndex(expandedIndex === idx ? null : idx)
                      }
                      className="p-1 text-[#77766d]"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          expandedIndex === idx ? "rotate-180 text-[#0b351e]" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Submenu */}
                {link.hasDropdown && expandedIndex === idx && (
                  <div className="mt-2 pl-3 space-y-2 border-l border-[#0b351e]/30">
                    {link.dropdownItems.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={onClose}
                        className="block text-xs text-[#77766d] hover:text-[#0b351e] py-1"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Action Button at bottom */}
        <div className="pt-6 border-t border-[#e4ddcf]">
          <Button
            href="#quote"
            variant="primary"
            size="lg"
            className="w-full"
            icon={<ArrowRight className="w-4 h-4" />}
            onClick={() => {
              onClose();
              if (onQuoteClick) onQuoteClick();
            }}
          >
            Get a Quote
          </Button>
        </div>
      </div>
    </div>
  );
}
