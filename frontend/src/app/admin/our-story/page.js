"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Sliders,
  Sparkles,
  Milestone,
  UserCheck,
  MousePointerClick,
  Save,
  Plus,
  Trash2,
  CheckCircle,
  RefreshCw,
  ExternalLink,
  AlertCircle,
  Upload,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import { ourStoryService } from "@/services/ourStoryService";
import { uploadService } from "@/services/uploadService";
import toast from "react-hot-toast";

function OurStoryCustomizerContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "hero";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadingHeroImg, setUploadingHeroImg] = useState(false);
  const [uploadingStoryImg, setUploadingStoryImg] = useState(false);
  const [uploadingFounderImg, setUploadingFounderImg] = useState(false);

  const [content, setContent] = useState({
    hero: {
      badge: "THE REVORG PHILOSOPHY",
      titleLine1: "More Than Merchandise.",
      titleHighlight: "We Craft Meaningful Experiences.",
      description:
        "Corporate gifting should never be an afterthought. We merge thoughtful design, bespoke branding, and flawless pan-India logistics to create moments people genuinely cherish.",
      bannerImage: "/images/hero/hero-banner-main.jpg",
      trustPills: [
        "100% Custom Tailored",
        "Curated Luxury Materials",
        "Pan-India Doorstep Delivery",
      ],
    },
    mission: {
      tag: "OUR JOURNEY",
      title: "Why Standard Gifting Simply Isn’t Enough Anymore.",
      storyImage: "/images/hero/hero-banner-main.jpg",
      imageTag: "Est. 2021",
      imageCaption: "Elevating Corporate Gifting Across India",
      paragraphs: [],
      stats: [],
    },
    milestonesSection: {
      tag: "SUCCESS STORY & MILESTONES",
      title: "How REVORG Grew Step by Step",
      subtitle:
        "From our genesis in 2021 to powering gifting for top enterprises—an authentic timeline of craftsmanship and scale.",
      milestones: [],
    },
    founder: {
      tag: "FOUNDER'S NOTE & VISION",
      quote:
        "“When a gift feels truly special, the brand behind it becomes unforgettable.”",
      name: "Aarav Mehra",
      designation: "Founder & Chief Curator, REVORG",
      image: "/images/team/founder.jpg",
      email: "aarav.mehra@revorg.com",
      linkedinUrl: "https://linkedin.com",
      bioParagraphs: [],
    },
    ctaSection: {
      title: "Ready to Create Unforgettable Gifting Moments?",
      description:
        "Speak directly with our brand gifting consultants to receive tailored mockups, catalog access, and transparent bulk pricing.",
      btnText: "Request a Custom Quote",
    },
  });

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await ourStoryService.getAdminContent();
      if (data) {
        setContent(data);
      }
    } catch (err) {
      console.error("Error loading Our Story config:", err);
      setErrorMessage("Failed to load Our Story content.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e, field) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (field === "hero") setUploadingHeroImg(true);
    if (field === "mission") setUploadingStoryImg(true);
    if (field === "founder") setUploadingFounderImg(true);

    try {
      const res = await uploadService.uploadImage(file);
      if (res?.url) {
        if (field === "hero") {
          setContent((prev) => ({
            ...prev,
            hero: { ...prev.hero, bannerImage: res.url },
          }));
        } else if (field === "mission") {
          setContent((prev) => ({
            ...prev,
            mission: { ...prev.mission, storyImage: res.url },
          }));
        } else if (field === "founder") {
          setContent((prev) => ({
            ...prev,
            founder: { ...prev.founder, image: res.url },
          }));
        }
        toast.success("Image uploaded successfully!");
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error(`Upload failed: ${err.message || "Failed to upload image"}`);
    } finally {
      if (field === "hero") setUploadingHeroImg(false);
      if (field === "mission") setUploadingStoryImg(false);
      if (field === "founder") setUploadingFounderImg(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setErrorMessage("");
      await ourStoryService.updateContent(content);
      toast.success("Our Story page updated and live!");
    } catch (err) {
      console.error("Error saving Our Story content:", err);
      toast.error("Failed to update Our Story content.");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "hero", label: "Hero Philosophy", icon: Sliders },
    { id: "mission", label: "Journey & Stats", icon: Sparkles },
    { id: "milestones", label: "Milestones Timeline", icon: Milestone },
    { id: "founder", label: "Founder's Vision", icon: UserCheck },
    { id: "cta", label: "Bottom CTA Banner", icon: MousePointerClick },
  ];

  return (
    <AdminLayout title="Our Story Customizer" breadcrumbs={["Admin", "Our Story"]}>
      <div className="space-y-6 w-full pb-16">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-7 rounded-3xl border border-[#E9E1D2] shadow-xs">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#103B25] uppercase tracking-wider mb-1">
              <span>Page Customizer</span>
              <span className="text-stone-300">•</span>
              <span className="text-amber-700">Our Story</span>
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">
              Customize Our Story Page
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              Update philosophy hero, milestone timeline, founder note, and stats live on the website.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/our-story"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Preview Live Page</span>
            </a>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-[#103B25] text-white hover:bg-[#0c2f1d] transition-all shadow-sm hover:shadow-md cursor-pointer disabled:opacity-50"
            >
              {saving ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : saveSuccess ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Feedback Alerts */}
        {saveSuccess && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Our Story page has been updated successfully and is now live!</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Section Tabs Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#103B25] text-white shadow-xs font-semibold"
                    : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#C5B99F]" : "text-stone-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        {loading ? (
          <div className="bg-white p-12 rounded-3xl border border-[#E9E1D2] text-center text-xs text-stone-500">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#103B25]" />
            Loading Our Story configuration...
          </div>
        ) : (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E1D2] shadow-xs">
            {/* 1. HERO SECTION TAB */}
            {activeTab === "hero" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">Hero Philosophy Header</h3>
                  <p className="text-xs text-stone-500">
                    Controls the top dark-green editorial banner and value pillars on /our-story.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Tagline / Eyebrow Pill
                    </label>
                    <input
                      type="text"
                      value={content.hero?.badge || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, badge: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Headline (First Part)
                    </label>
                    <input
                      type="text"
                      value={content.hero?.titleLine1 || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, titleLine1: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Headline Highlight (Italics Part)
                    </label>
                    <input
                      type="text"
                      value={content.hero?.titleHighlight || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, titleHighlight: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Hero Description Subtitle
                    </label>
                    <textarea
                      rows={3}
                      value={content.hero?.description || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, description: e.target.value },
                        })
                      }
                      className="w-full text-xs p-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Hero Background Image
                    </label>
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0 flex items-center justify-center">
                        {content.hero?.bannerImage ? (
                          <img
                            src={content.hero.bannerImage}
                            alt="Hero Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-stone-400" />
                        )}
                      </div>

                      <div className="flex-1 w-full space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={content.hero?.bannerImage || ""}
                            onChange={(e) =>
                              setContent({
                                ...content,
                                hero: { ...content.hero, bannerImage: e.target.value },
                              })
                            }
                            className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                          />
                          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103B25] text-white hover:bg-[#0c2f1d] text-xs font-semibold cursor-pointer shrink-0 transition-colors">
                            {uploadingHeroImg ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Uploading...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="w-3.5 h-3.5" />
                                <span>Upload</span>
                              </>
                            )}
                            <input
                              type="file"
                              accept="image/*"
                              disabled={uploadingHeroImg}
                              onChange={(e) => handleFileUpload(e, "hero")}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust Pills */}
                <div className="pt-4 border-t border-stone-100">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Trust Highlights (Under Headline)
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const pills = content.hero?.trustPills || [];
                        setContent({
                          ...content,
                          hero: { ...content.hero, trustPills: [...pills, "New Highlight"] },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#103B25] font-semibold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Highlight</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(content.hero?.trustPills || []).map((pill, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-2 justify-between"
                      >
                        <input
                          type="text"
                          value={pill}
                          onChange={(e) => {
                            const updated = [...content.hero.trustPills];
                            updated[idx] = e.target.value;
                            setContent({
                              ...content,
                              hero: { ...content.hero, trustPills: updated },
                            });
                          }}
                          className="flex-1 text-xs px-2.5 py-1.5 bg-white rounded-lg border border-stone-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = content.hero.trustPills.filter((_, i) => i !== idx);
                            setContent({
                              ...content,
                              hero: { ...content.hero, trustPills: updated },
                            });
                          }}
                          className="text-stone-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. MISSION & JOURNEY TAB */}
            {activeTab === "mission" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">
                    Why Standard Gifting Isn't Enough (Story & Stats)
                  </h3>
                  <p className="text-xs text-stone-500">
                    Manage the two-column narrative section with showcase picture and key numbers.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Eyebrow Tag
                    </label>
                    <input
                      type="text"
                      value={content.mission?.tag || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          mission: { ...content.mission, tag: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Main Heading
                    </label>
                    <input
                      type="text"
                      value={content.mission?.title || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          mission: { ...content.mission, title: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Showcase Picture
                    </label>
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0 flex items-center justify-center">
                        {content.mission?.storyImage ? (
                          <img
                            src={content.mission.storyImage}
                            alt="Story Image Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-stone-400" />
                        )}
                      </div>

                      <div className="flex-1 w-full space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={content.mission?.storyImage || ""}
                            onChange={(e) =>
                              setContent({
                                ...content,
                                mission: { ...content.mission, storyImage: e.target.value },
                              })
                            }
                            className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                          />
                          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103B25] text-white hover:bg-[#0c2f1d] text-xs font-semibold cursor-pointer shrink-0 transition-colors">
                            {uploadingStoryImg ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Uploading...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="w-3.5 h-3.5" />
                                <span>Upload</span>
                              </>
                            )}
                            <input
                              type="file"
                              accept="image/*"
                              disabled={uploadingStoryImg}
                              onChange={(e) => handleFileUpload(e, "mission")}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Image Est. Badge
                    </label>
                    <input
                      type="text"
                      value={content.mission?.imageTag || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          mission: { ...content.mission, imageTag: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Image Caption
                    </label>
                    <input
                      type="text"
                      value={content.mission?.imageCaption || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          mission: { ...content.mission, imageCaption: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>
                </div>

                {/* Key Metric Numbers / Stats */}
                <div className="pt-4 border-t border-stone-100">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Key Metrics & Numbers (3 Stats)
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const stats = content.mission?.stats || [];
                        setContent({
                          ...content,
                          mission: {
                            ...content.mission,
                            stats: [...stats, { value: "100+", label: "New Stat" }],
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#103B25] font-semibold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Metric</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(content.mission?.stats || []).map((st, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-stone-400">
                            Stat #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = content.mission.stats.filter((_, i) => i !== idx);
                              setContent({
                                ...content,
                                mission: { ...content.mission, stats: updated },
                              });
                            }}
                            className="text-stone-400 hover:text-red-600 p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={st.value}
                          placeholder="e.g. 50K+"
                          onChange={(e) => {
                            const updated = [...content.mission.stats];
                            updated[idx].value = e.target.value;
                            setContent({
                              ...content,
                              mission: { ...content.mission, stats: updated },
                            });
                          }}
                          className="w-full text-xs font-bold px-2.5 py-1.5 bg-white rounded-lg border border-stone-200"
                        />
                        <input
                          type="text"
                          value={st.label}
                          placeholder="e.g. Kits Delivered"
                          onChange={(e) => {
                            const updated = [...content.mission.stats];
                            updated[idx].label = e.target.value;
                            setContent({
                              ...content,
                              mission: { ...content.mission, stats: updated },
                            });
                          }}
                          className="w-full text-xs px-2.5 py-1.5 bg-white rounded-lg border border-stone-200"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Paragraphs */}
                <div className="pt-4 border-t border-stone-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Story Narrative Paragraphs
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const paras = content.mission?.paragraphs || [];
                        setContent({
                          ...content,
                          mission: {
                            ...content.mission,
                            paragraphs: [...paras, "Add your new story paragraph here..."],
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#103B25] font-semibold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Paragraph</span>
                    </button>
                  </div>

                  {(content.mission?.paragraphs || []).map((para, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <textarea
                        rows={2}
                        value={para}
                        onChange={(e) => {
                          const updated = [...content.mission.paragraphs];
                          updated[idx] = e.target.value;
                          setContent({
                            ...content,
                            mission: { ...content.mission, paragraphs: updated },
                          });
                        }}
                        className="flex-1 text-xs p-3 bg-stone-50 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updated = content.mission.paragraphs.filter((_, i) => i !== idx);
                          setContent({
                            ...content,
                            mission: { ...content.mission, paragraphs: updated },
                          });
                        }}
                        className="text-stone-400 hover:text-red-600 p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. MILESTONES TIMELINE TAB */}
            {activeTab === "milestones" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">
                    Step-by-Step Milestones Timeline
                  </h3>
                  <p className="text-xs text-stone-500">
                    Manage the authentic zig-zag timeline detailing company genesis and scale.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Section Tag
                    </label>
                    <input
                      type="text"
                      value={content.milestonesSection?.tag || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          milestonesSection: {
                            ...content.milestonesSection,
                            tag: e.target.value,
                          },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Section Title
                    </label>
                    <input
                      type="text"
                      value={content.milestonesSection?.title || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          milestonesSection: {
                            ...content.milestonesSection,
                            title: e.target.value,
                          },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Section Subtitle
                    </label>
                    <input
                      type="text"
                      value={content.milestonesSection?.subtitle || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          milestonesSection: {
                            ...content.milestonesSection,
                            subtitle: e.target.value,
                          },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Timeline Milestone Cards
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const list = content.milestonesSection?.milestones || [];
                        setContent({
                          ...content,
                          milestonesSection: {
                            ...content.milestonesSection,
                            milestones: [
                              ...list,
                              {
                                year: "2027",
                                tag: "NEXT HORIZON",
                                title: "Global Expansion",
                                desc: "Expanding bespoke gifting logistics across international enterprises.",
                                highlight: "Global Dispatch Hub",
                                iconName: "Sparkles",
                              },
                            ],
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#103B25] text-white hover:bg-[#0c2f1d] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Milestone</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(content.milestonesSection?.milestones || []).map((ms, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3 relative group"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-bold text-[#103B25] bg-white px-2.5 py-1 rounded-md border border-stone-200">
                            Milestone #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = content.milestonesSection.milestones.filter(
                                (_, i) => i !== idx
                              );
                              setContent({
                                ...content,
                                milestonesSection: {
                                  ...content.milestonesSection,
                                  milestones: updated,
                                },
                              });
                            }}
                            className="text-stone-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={ms.year}
                            placeholder="Year (e.g. 2021)"
                            onChange={(e) => {
                              const updated = [...content.milestonesSection.milestones];
                              updated[idx].year = e.target.value;
                              setContent({
                                ...content,
                                milestonesSection: {
                                  ...content.milestonesSection,
                                  milestones: updated,
                                },
                              });
                            }}
                            className="text-xs font-bold px-3 py-2 bg-white rounded-lg border border-stone-200"
                          />
                          <input
                            type="text"
                            value={ms.tag}
                            placeholder="Tag (e.g. THE GENESIS)"
                            onChange={(e) => {
                              const updated = [...content.milestonesSection.milestones];
                              updated[idx].tag = e.target.value;
                              setContent({
                                ...content,
                                milestonesSection: {
                                  ...content.milestonesSection,
                                  milestones: updated,
                                },
                              });
                            }}
                            className="text-xs px-3 py-2 bg-white rounded-lg border border-stone-200"
                          />
                          <input
                            type="text"
                            value={ms.highlight}
                            placeholder="Key Achievement Pill"
                            onChange={(e) => {
                              const updated = [...content.milestonesSection.milestones];
                              updated[idx].highlight = e.target.value;
                              setContent({
                                ...content,
                                milestonesSection: {
                                  ...content.milestonesSection,
                                  milestones: updated,
                                },
                              });
                            }}
                            className="text-xs px-3 py-2 bg-white rounded-lg border border-stone-200"
                          />
                        </div>

                        <input
                          type="text"
                          value={ms.title}
                          placeholder="Milestone Title"
                          onChange={(e) => {
                            const updated = [...content.milestonesSection.milestones];
                            updated[idx].title = e.target.value;
                            setContent({
                              ...content,
                              milestonesSection: {
                                ...content.milestonesSection,
                                milestones: updated,
                              },
                            });
                          }}
                          className="w-full text-xs font-semibold px-3 py-2 bg-white rounded-lg border border-stone-200"
                        />

                        <textarea
                          rows={2}
                          value={ms.desc}
                          placeholder="Description narrative..."
                          onChange={(e) => {
                            const updated = [...content.milestonesSection.milestones];
                            updated[idx].desc = e.target.value;
                            setContent({
                              ...content,
                              milestonesSection: {
                                ...content.milestonesSection,
                                milestones: updated,
                              },
                            });
                          }}
                          className="w-full text-xs p-3 bg-white rounded-lg border border-stone-200"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. FOUNDER'S VISION TAB */}
            {activeTab === "founder" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">
                    Founder's Note & Leadership Profile
                  </h3>
                  <p className="text-xs text-stone-500">
                    Manage founder photo, quote, bio paragraphs, and social contact links.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Founder's Main Quote
                    </label>
                    <input
                      type="text"
                      value={content.founder?.quote || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          founder: { ...content.founder, quote: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Founder Name
                    </label>
                    <input
                      type="text"
                      value={content.founder?.name || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          founder: { ...content.founder, name: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Designation
                    </label>
                    <input
                      type="text"
                      value={content.founder?.designation || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          founder: { ...content.founder, designation: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={content.founder?.email || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          founder: { ...content.founder, email: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      LinkedIn Profile URL
                    </label>
                    <input
                      type="text"
                      value={content.founder?.linkedinUrl || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          founder: { ...content.founder, linkedinUrl: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Founder Portrait Photo
                    </label>
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0 flex items-center justify-center">
                        {content.founder?.image ? (
                          <img
                            src={content.founder.image}
                            alt="Founder Portrait"
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-stone-400" />
                        )}
                      </div>

                      <div className="flex-1 w-full space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={content.founder?.image || ""}
                            onChange={(e) =>
                              setContent({
                                ...content,
                                founder: { ...content.founder, image: e.target.value },
                              })
                            }
                            className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                          />
                          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103B25] text-white hover:bg-[#0c2f1d] text-xs font-semibold cursor-pointer shrink-0 transition-colors">
                            {uploadingFounderImg ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Uploading...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="w-3.5 h-3.5" />
                                <span>Upload Photo</span>
                              </>
                            )}
                            <input
                              type="file"
                              accept="image/*"
                              disabled={uploadingFounderImg}
                              onChange={(e) => handleFileUpload(e, "founder")}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio Paragraphs */}
                <div className="pt-4 border-t border-stone-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Founder Vision Bio Paragraphs
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const bios = content.founder?.bioParagraphs || [];
                        setContent({
                          ...content,
                          founder: {
                            ...content.founder,
                            bioParagraphs: [...bios, "Add your bio insight here..."],
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#103B25] font-semibold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Bio Paragraph</span>
                    </button>
                  </div>

                  {(content.founder?.bioParagraphs || []).map((bio, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <textarea
                        rows={2}
                        value={bio}
                        onChange={(e) => {
                          const updated = [...content.founder.bioParagraphs];
                          updated[idx] = e.target.value;
                          setContent({
                            ...content,
                            founder: { ...content.founder, bioParagraphs: updated },
                          });
                        }}
                        className="flex-1 text-xs p-3 bg-stone-50 rounded-xl border border-stone-200"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updated = content.founder.bioParagraphs.filter((_, i) => i !== idx);
                          setContent({
                            ...content,
                            founder: { ...content.founder, bioParagraphs: updated },
                          });
                        }}
                        className="text-stone-400 hover:text-red-600 p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. CTA TAB */}
            {activeTab === "cta" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">
                    Bottom Custom Quote Banner
                  </h3>
                  <p className="text-xs text-stone-500">
                    Controls the final call-to-action block before the footer.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Banner Heading
                    </label>
                    <input
                      type="text"
                      value={content.ctaSection?.title || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          ctaSection: { ...content.ctaSection, title: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={content.ctaSection?.description || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          ctaSection: { ...content.ctaSection, description: e.target.value },
                        })
                      }
                      className="w-full text-xs p-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={content.ctaSection?.btnText || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          ctaSection: { ...content.ctaSection, btnText: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default function AdminOurStoryPage() {
  return (
    <Suspense
      fallback={
        <AdminLayout title="Our Story Customizer" breadcrumbs={["Admin", "Our Story"]}>
          <div className="bg-white p-12 rounded-3xl border border-[#E9E1D2] text-center text-xs text-stone-500">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#103B25]" />
            Loading Our Story customizer...
          </div>
        </AdminLayout>
      }
    >
      <OurStoryCustomizerContent />
    </Suspense>
  );
}
