"use client";

import { useState, useEffect } from "react";
import {
  X,
  Globe,
  Share2,
  Code2,
  HelpCircle,
  Eye,
  Plus,
  Trash2,
  Check,
  Save,
  RotateCcw,
  Sparkles,
  Search,
} from "lucide-react";
import toast from "react-hot-toast";

export default function CitySeoModal({ city, isOpen, onClose, onSave }) {
  const [activeTab, setActiveTab] = useState("meta");
  const [activeQuickSlug, setActiveQuickSlug] = useState("main");
  const [newKeyword, setNewKeyword] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    targetSubSlug: "",
    metaTitle: "",
    metaDescription: "",
    focusKeywords: [],
    canonicalUrl: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    customSchemaJson: "",
    faqs: [],
  });

  useEffect(() => {
    if (city) {
      const citySlug = city.slug || city.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const existingSeo = city.seo || {};

      setFormData({
        name: city.name || "",
        slug: citySlug,
        targetSubSlug: existingSeo.targetSubSlug || citySlug,
        metaTitle:
          existingSeo.metaTitle ||
          `Corporate Gifting in ${city.name} - Luxury Welcome Kits & Hampers | REVORG`,
        metaDescription:
          existingSeo.metaDescription ||
          `Custom corporate gifts, employee welcome kits, and luxury executive hampers in ${city.name} Delhi NCR. Fast dispatch with free digital mockups.`,
        focusKeywords:
          existingSeo.focusKeywords && existingSeo.focusKeywords.length > 0
            ? existingSeo.focusKeywords
            : [
                `corporate gifting ${citySlug}`,
                `welcome kits ${citySlug}`,
                `custom hampers ${citySlug}`,
                `employee gifting ${citySlug}`,
              ],
        canonicalUrl:
          existingSeo.canonicalUrl || `https://revorg.in/corporate-gifting/${citySlug}`,
        ogTitle:
          existingSeo.ogTitle ||
          `REVORG Corporate Gifting & Welcome Kits ${city.name}`,
        ogDescription:
          existingSeo.ogDescription ||
          `Bespoke corporate gifting solutions across ${city.name} NCR.`,
        ogImage: existingSeo.ogImage || "/images/hero/hero-banner-main.jpg",
        customSchemaJson: existingSeo.customSchemaJson || "",
        faqs:
          existingSeo.faqs && existingSeo.faqs.length > 0
            ? existingSeo.faqs
            : [
                {
                  q: `Do you provide physical sample kits in ${city.name}?`,
                  a: `Yes, we deliver fully branded sample boxes directly to your ${city.name} office for review before bulk production.`,
                },
                {
                  q: `What is the delivery timeline for corporate gifts in ${city.name}?`,
                  a: `Standard customized orders dispatch within 24 to 48 hours across ${city.name} and NCR corporate tech corridors.`,
                },
              ],
      });
    }
  }, [city]);

  if (!isOpen || !city) return null;

  const handleAddKeyword = () => {
    if (!newKeyword.trim()) return;
    if (!formData.focusKeywords.includes(newKeyword.trim())) {
      setFormData({
        ...formData,
        focusKeywords: [...formData.focusKeywords, newKeyword.trim()],
      });
    }
    setNewKeyword("");
  };

  const handleRemoveKeyword = (kw) => {
    setFormData({
      ...formData,
      focusKeywords: formData.focusKeywords.filter((k) => k !== kw),
    });
  };

  const handleQuickAddKeyword = (kw) => {
    if (!formData.focusKeywords.includes(kw)) {
      setFormData({
        ...formData,
        focusKeywords: [...formData.focusKeywords, kw],
      });
    }
  };

  const handleAddFaq = () => {
    setFormData({
      ...formData,
      faqs: [
        ...formData.faqs,
        {
          q: `Can products be customized with our company logo in ${formData.name}?`,
          a: `Yes, laser engraving, UV printing, embroidery and debossing are standard on all our kits.`,
        },
      ],
    });
  };

  const handleRemoveFaq = (idx) => {
    setFormData({
      ...formData,
      faqs: formData.faqs.filter((_, i) => i !== idx),
    });
  };

  const handleQuickSlugSelect = (type) => {
    setActiveQuickSlug(type);
    const base = city.slug || "delhi";
    if (type === "main") {
      setFormData((prev) => ({ ...prev, targetSubSlug: base }));
    } else if (type === "welcome-kits") {
      setFormData((prev) => ({ ...prev, targetSubSlug: `${base}/welcome-kits` }));
    } else if (type === "executive-gifts") {
      setFormData((prev) => ({ ...prev, targetSubSlug: `${base}/executive-gifts` }));
    } else if (type === "festive-hampers") {
      setFormData((prev) => ({ ...prev, targetSubSlug: `${base}/festive-hampers` }));
    } else if (type === "tech-kits") {
      setFormData((prev) => ({ ...prev, targetSubSlug: `${base}/tech-kits` }));
    }
  };

  const handleSaveSubmit = async () => {
    const payload = {
      seo: {
        targetSubSlug: formData.targetSubSlug,
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        focusKeywords: formData.focusKeywords,
        canonicalUrl: formData.canonicalUrl,
        ogTitle: formData.ogTitle,
        ogDescription: formData.ogDescription,
        ogImage: formData.ogImage,
        customSchemaJson: formData.customSchemaJson,
        faqs: formData.faqs,
      },
    };

    await onSave(city.id || city._id, payload);
    onClose();
  };

  const currentLiveUrl = `https://revorg.in/corporate-gifting/${formData.targetSubSlug || formData.slug}`;

  // Character limit calculation
  const titleLen = formData.metaTitle.length;
  const descLen = formData.metaDescription.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      {/* Dark Luxury Modal Shell matching user's reference */}
      <div className="bg-[#0b131e] text-[#f1f5f9] rounded-3xl border border-[#1e293b] shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden font-sans">
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-[#1e293b] flex items-center justify-between gap-4 shrink-0 bg-[#070d17]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0284c7]/20 border border-[#0284c7]/30 flex items-center justify-center text-[#38bdf8] shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Configure SEO & Social Sharing
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-md bg-[#0284c7]/20 border border-[#0284c7]/40 text-[#38bdf8]">
                  {city.name}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Google Search Meta, Open Graph (WhatsApp/FB/X), Local Micro Areas & Rich FAQs Schema
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Target Slug Selector Row */}
        <div className="px-5 sm:px-6 py-3.5 bg-[#0e1726] border-b border-[#1e293b] text-xs flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> TARGET PAGE / SUB-SLUG:
            </span>
            <span className="text-slate-400 font-mono text-[11px] bg-black/40 px-2 py-1 rounded-md border border-slate-700">
              /corporate-gifting/{formData.targetSubSlug}/
            </span>
          </div>

          {/* Quick pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Quick:</span>
            {[
              { id: "main", label: "Main Hub" },
              { id: "welcome-kits", label: "welcome-kits" },
              { id: "executive-gifts", label: "executive-gifts" },
              { id: "festive-hampers", label: "festive-hampers" },
              { id: "tech-kits", label: "tech-kits" },
            ].map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => handleQuickSlugSelect(q.id)}
                className={`text-[10px] font-semibold px-2 py-1 rounded-md transition-all cursor-pointer ${
                  activeQuickSlug === q.id
                    ? "bg-[#0284c7] text-white shadow-xs"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Target Banner */}
        <div className="px-5 sm:px-6 py-2 bg-[#022c22]/60 border-b border-[#064e3b] text-[11px] text-emerald-300 flex items-center gap-2 shrink-0">
          <span className="font-semibold">Active Target:</span>
          <a
            href={currentLiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 underline font-mono text-[11px] truncate hover:text-emerald-300"
          >
            {currentLiveUrl}
          </a>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 sm:px-6 pt-3 border-b border-[#1e293b] flex gap-2 overflow-x-auto shrink-0 bg-[#070d17]">
          {[
            { id: "meta", label: "Search Engine Meta", icon: Globe },
            { id: "social", label: "Social Sharing (OG / X)", icon: Share2 },
            { id: "schema", label: "Custom Schema (JSON-LD)", icon: Code2 },
            { id: "faqs", label: `Google FAQs (${formData.faqs.length})`, icon: HelpCircle },
            { id: "preview", label: "Live SERP Previews", icon: Eye },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSel = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-semibold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                  isSel
                    ? "bg-[#0b131e] text-[#38bdf8] border-[#38bdf8]"
                    : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* TAB 1: SEARCH ENGINE META */}
          {activeTab === "meta" && (
            <div className="space-y-5 animate-in fade-in">
              {/* Custom URL Slug */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-400" />
                    <span>CUSTOM URL SLUG</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        targetSubSlug: city.slug,
                      })
                    }
                    className="text-[11px] text-sky-400 hover:underline flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset to default slug</span>
                  </button>
                </div>

                <div className="flex items-center rounded-xl bg-[#070d17] border border-slate-700 overflow-hidden text-xs">
                  <span className="px-3 py-2.5 text-slate-400 bg-slate-800/60 font-mono text-[11px] border-r border-slate-700">
                    /corporate-gifting/
                  </span>
                  <input
                    type="text"
                    value={formData.targetSubSlug}
                    onChange={(e) =>
                      setFormData({ ...formData, targetSubSlug: e.target.value })
                    }
                    className="flex-1 px-3 py-2.5 bg-transparent text-white font-mono text-xs focus:outline-none"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Target Live URL: <span className="text-sky-400">{currentLiveUrl}</span>
                </p>
              </div>

              {/* Meta Title */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-200">
                    META TITLE (GOOGLE SERP) *
                  </label>
                  <span
                    className={`text-[11px] font-mono ${
                      titleLen > 60 ? "text-amber-400" : "text-emerald-400"
                    }`}
                  >
                    {titleLen}/60 characters {titleLen > 60 ? "(May truncate)" : "(Optimal)"}
                  </span>
                </div>
                <input
                  type="text"
                  value={formData.metaTitle}
                  onChange={(e) =>
                    setFormData({ ...formData, metaTitle: e.target.value })
                  }
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#070d17] border border-slate-700 text-white focus:outline-none focus:border-sky-500 font-medium"
                />
              </div>

              {/* Meta Description */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-200">
                    META DESCRIPTION (SEARCH SNIPPET) *
                  </label>
                  <span
                    className={`text-[11px] font-mono ${
                      descLen > 160 ? "text-amber-400" : "text-emerald-400"
                    }`}
                  >
                    {descLen}/160 characters {descLen > 160 ? "(May truncate)" : "(Max limit)"}
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={formData.metaDescription}
                  onChange={(e) =>
                    setFormData({ ...formData, metaDescription: e.target.value })
                  }
                  className="w-full text-xs p-3.5 rounded-xl bg-[#070d17] border border-slate-700 text-white focus:outline-none focus:border-sky-500 font-sans leading-relaxed resize-none"
                />
              </div>

              {/* Focus Keywords & Search Queries */}
              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">
                  FOCUS KEYWORDS & SEARCH QUERIES
                </label>
                <div className="flex gap-2 mb-2.5">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddKeyword())}
                      placeholder={`e.g. corporate gifting ${city.name.toLowerCase()}, welcome kits ${city.slug}`}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#070d17] border border-slate-700 text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddKeyword}
                    className="px-4 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                {/* Tags List */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.focusKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs bg-[#0e2439] border border-[#0284c7]/40 text-sky-200"
                    >
                      <span>{kw}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveKeyword(kw)}
                        className="text-sky-400 hover:text-red-400 ml-0.5"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>

                {/* Quick Add suggestions for Delhi NCR */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] flex flex-wrap items-center gap-2">
                  <span className="text-slate-400 font-semibold">Quick Add:</span>
                  {[
                    `+ ${city.name} Corporate Gifts`,
                    `+ Welcome Kits ${city.name}`,
                    `+ Executive Hampers ${city.name}`,
                    `+ Logo Branding NCR`,
                  ].map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleQuickAddKeyword(s.replace("+ ", ""))}
                      className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SOCIAL SHARING */}
          {activeTab === "social" && (
            <div className="space-y-5 animate-in fade-in">
              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">
                  OPEN GRAPH TITLE (WHATSAPP / LINKEDIN / X)
                </label>
                <input
                  type="text"
                  value={formData.ogTitle}
                  onChange={(e) =>
                    setFormData({ ...formData, ogTitle: e.target.value })
                  }
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#070d17] border border-slate-700 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">
                  OPEN GRAPH DESCRIPTION
                </label>
                <textarea
                  rows={2}
                  value={formData.ogDescription}
                  onChange={(e) =>
                    setFormData({ ...formData, ogDescription: e.target.value })
                  }
                  className="w-full text-xs p-3.5 rounded-xl bg-[#070d17] border border-slate-700 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">
                  SOCIAL SHARING BANNER IMAGE URL
                </label>
                <input
                  type="text"
                  value={formData.ogImage}
                  onChange={(e) =>
                    setFormData({ ...formData, ogImage: e.target.value })
                  }
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#070d17] border border-slate-700 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">
                  CANONICAL URL
                </label>
                <input
                  type="text"
                  value={formData.canonicalUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, canonicalUrl: e.target.value })
                  }
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#070d17] border border-slate-700 text-white focus:outline-none focus:border-sky-500 font-mono text-[11px]"
                />
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOM SCHEMA */}
          {activeTab === "schema" && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">
                    JSON-LD LOCAL BUSINESS & PRODUCT SCHEMA
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Structured data injected in &lt;head&gt; for Google rich cards & city-specific ranking.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const defaultSchema = {
                      "@context": "https://schema.org",
                      "@type": "LocalBusiness",
                      name: `REVORG Corporate Gifting ${city.name}`,
                      image: "https://revorg.in/images/hero/hero-banner-main.jpg",
                      url: currentLiveUrl,
                      telephone: "+919876543210",
                      priceRange: "₹₹",
                      address: {
                        "@type": "PostalAddress",
                        addressLocality: city.name,
                        addressRegion: "Delhi NCR",
                        addressCountry: "IN",
                      },
                      areaServed: city.hubAreas || [],
                    };
                    setFormData({
                      ...formData,
                      customSchemaJson: JSON.stringify(defaultSchema, null, 2),
                    });
                  }}
                  className="text-xs text-sky-400 hover:underline"
                >
                  Generate Default NCR Schema
                </button>
              </div>

              <textarea
                rows={10}
                value={
                  formData.customSchemaJson ||
                  JSON.stringify(
                    {
                      "@context": "https://schema.org",
                      "@type": "LocalBusiness",
                      name: `REVORG Corporate Gifting ${city.name}`,
                      url: currentLiveUrl,
                      areaServed: city.hubAreas || [],
                    },
                    null,
                    2
                  )
                }
                onChange={(e) =>
                  setFormData({ ...formData, customSchemaJson: e.target.value })
                }
                className="w-full font-mono text-[11px] p-4 rounded-xl bg-[#070d17] border border-slate-700 text-emerald-400 focus:outline-none focus:border-sky-500 leading-relaxed"
              />
            </div>
          )}

          {/* TAB 4: GOOGLE FAQS */}
          {activeTab === "faqs" && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">
                    Rich FAQ Snippets (Google Accordion Schema)
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Questions answered here get displayed directly under the Google search result snippet.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="px-3 py-1.5 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>

              <div className="space-y-3">
                {formData.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#070d17] border border-slate-700 space-y-2 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-sky-400 uppercase">
                        Question #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFaq(idx)}
                        className="text-slate-400 hover:text-red-400 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <input
                      type="text"
                      value={faq.q}
                      placeholder="Question..."
                      onChange={(e) => {
                        const updated = [...formData.faqs];
                        updated[idx].q = e.target.value;
                        setFormData({ ...formData, faqs: updated });
                      }}
                      className="w-full text-xs font-semibold px-3 py-2 bg-slate-900 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-sky-500"
                    />

                    <textarea
                      rows={2}
                      value={faq.a}
                      placeholder="Answer..."
                      onChange={(e) => {
                        const updated = [...formData.faqs];
                        updated[idx].a = e.target.value;
                        setFormData({ ...formData, faqs: updated });
                      }}
                      className="w-full text-xs p-3 bg-slate-900 rounded-lg border border-slate-700 text-slate-300 focus:outline-none focus:border-sky-500 resize-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: LIVE SERP PREVIEW */}
          {activeTab === "preview" && (
            <div className="space-y-6 animate-in fade-in">
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                  Google Search (SERP) Desktop Preview
                </h4>
                <div className="p-4 rounded-2xl bg-white text-slate-900 border border-slate-300 max-w-xl font-sans">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-5 h-5 rounded-full bg-[#103B25] flex items-center justify-center text-[10px] text-white font-bold">
                      R
                    </div>
                    <div>
                      <span className="text-[11px] text-[#202124] font-medium block leading-tight">
                        REVORG Corporate Gifting
                      </span>
                      <span className="text-[10px] text-[#4d5156] font-mono block leading-tight truncate">
                        {currentLiveUrl}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-base text-[#1a0dab] hover:underline cursor-pointer font-medium leading-snug line-clamp-1">
                    {formData.metaTitle}
                  </h3>
                  <p className="text-xs text-[#4d5156] mt-1 leading-relaxed line-clamp-2">
                    {formData.metaDescription}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                  WhatsApp / Social Sharing Card Preview
                </h4>
                <div className="p-3.5 rounded-2xl bg-[#0f2027] border border-slate-700 max-w-md">
                  <div className="h-36 rounded-xl bg-slate-800 border border-slate-700 overflow-hidden relative mb-2.5">
                    <img
                      src={formData.ogImage || "/images/hero/hero-banner-main.jpg"}
                      alt="OG Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">
                    revorg.in
                  </span>
                  <h4 className="text-xs font-bold text-white mt-0.5 line-clamp-1">
                    {formData.ogTitle || formData.metaTitle}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">
                    {formData.ogDescription || formData.metaDescription}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#1e293b] flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#070d17] shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>City:</span>
            <strong className="text-white">{city.name}</strong>
            <span className="text-slate-600">•</span>
            <span>Target Slug:</span>
            <strong className="text-sky-400 font-mono">{formData.targetSubSlug || formData.slug}</strong>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveSubmit}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#059669] hover:from-[#0369a1] hover:to-[#047857] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>SAVE & DEPLOY SEO</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
