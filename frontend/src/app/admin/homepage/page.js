"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Sliders,
  Sparkles,
  GitPullRequest,
  HelpCircle,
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
  Video
} from "lucide-react";
import { homepageService } from "@/services/homepageService";
import { uploadService } from "@/services/uploadService";
import toast from "react-hot-toast";

function HomepageCustomizerContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "hero";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingSlideIndex, setUploadingSlideIndex] = useState(null);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const [content, setContent] = useState({
    hero: {
      badge: "Corporate Gifting Solutions",
      titleLine1: "Gifts That Make",
      titleLine2: "Your Brand",
      titleHighlight: "Unforgettable.",
      description:
        "Thoughtfully curated corporate gifts, employee welcome kits and branded merchandise that bring people and brands closer.",
      exploreBtnText: "Explore Our Collection",
      exploreBtnLink: "#categories",
      videoBtnText: "Watch Video",
      videoUrl: "",
      bannerImage: "/images/hero/hero-banner-main.jpg",
    },
    whyChooseUs: {
      heading: "Why Choose \nREVORG?",
      description:
        "We go beyond gifting. We create lasting impressions with quality, creativity and care.",
      ctaText: "Learn More",
      ctaLink: "#quote",
      features: [],
    },
    howItWorks: {
      badge: "REVORG",
      title: "How It Works",
      subtitle: "Three simple steps to curate seamless corporate gifting.",
      steps: [],
    },
    faqs: [],
    ctaSection: {
      badge: "Custom Corporate Orders",
      title: "Get a Quote for Your Corporate Gifting Needs.",
      description:
        "From bespoke onboarding boxes to grand festival hampers, let us craft premium gifting experiences tailored to your brand identity and budget.",
      points: [],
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
      const data = await homepageService.getAdminContent();
      if (data) {
        setContent(data);
      }
    } catch (err) {
      console.error("Error loading homepage config:", err);
      setErrorMessage("Failed to load homepage content. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setErrorMessage("");
    try {
      const res = await uploadService.uploadImage(file);
      if (res?.url) {
        setContent((prev) => ({
          ...prev,
          hero: {
            ...prev.hero,
            bannerImage: res.url,
          },
        }));
        toast.success("Hero banner uploaded to Cloudinary!");
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error(`Upload failed: ${err.message || "Could not upload image"}`);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSlideImageUpload = async (e, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingSlideIndex(index);
    setErrorMessage("");
    try {
      const res = await uploadService.uploadImage(file);
      if (res?.url) {
        setContent((prev) => {
          const currentSlides = [...(prev.hero?.slideImages || [
            "/images/hero/hero-slide-2.jpg",
            "/images/hero/hero-slide-3.jpg",
            "/images/hero/hero-slide-4.jpg",
          ])];
          currentSlides[index] = res.url;
          return {
            ...prev,
            hero: {
              ...prev.hero,
              slideImages: currentSlides,
            },
          };
        });
        toast.success(`Slide ${index + 2} image uploaded to Cloudinary!`);
      }
    } catch (err) {
      console.error("Slide upload error:", err);
      toast.error(`Slide upload failed: ${err.message || "Could not upload image"}`);
    } finally {
      setUploadingSlideIndex(null);
    }
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    setErrorMessage("");
    try {
      const res = await uploadService.uploadImage(file);
      if (res?.url) {
        setContent((prev) => ({
          ...prev,
          hero: {
            ...prev.hero,
            videoUrl: res.url,
          },
        }));
        toast.success("Watch video uploaded successfully!");
      }
    } catch (err) {
      console.error("Video upload error:", err);
      toast.error(`Video upload failed: ${err.message || "Could not upload video"}`);
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setErrorMessage("");
      await homepageService.updateContent(content);
      toast.success("Homepage saved and live on website!");
    } catch (err) {
      console.error("Error updating homepage:", err);
      toast.error("Failed to update homepage content.");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "hero", label: "Hero Banner", icon: Sliders },
    { id: "why-choose", label: "Why Choose Us", icon: Sparkles },
    { id: "how-it-works", label: "How It Works", icon: GitPullRequest },
    { id: "faqs", label: "FAQs Management", icon: HelpCircle },
    { id: "cta", label: "CTA / Quote Banner", icon: MousePointerClick },
  ];

  return (
    <AdminLayout title="Homepage Customizer" breadcrumbs={["Admin", "Homepage"]}>
      <div className="space-y-6 w-full pb-16">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-7 rounded-3xl border border-[#E9E1D2] shadow-xs">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#103B25] uppercase tracking-wider mb-1">
              <span>Homepage Customizer</span>
              <span className="text-stone-300">•</span>
              <span className="text-amber-700">Dynamic Controls</span>
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">
              Customize Homepage Sections
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              Select any section tab below to update headlines, banners, points, and buttons live on the website.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Preview Live Site</span>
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
            <span>Homepage sections have been updated successfully and are now live!</span>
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
            Loading homepage configuration...
          </div>
        ) : (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E1D2] shadow-xs">
            {/* 1. HERO SECTION TAB */}
            {activeTab === "hero" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">Hero Section Settings</h3>
                  <p className="text-xs text-stone-500">
                    Controls the primary above-the-fold banner on the homepage.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Eyebrow Badge Text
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
                      placeholder="e.g. Corporate Gifting Solutions"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Headline Line 1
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
                      placeholder="e.g. Gifts That Make"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Headline Line 2
                    </label>
                    <input
                      type="text"
                      value={content.hero?.titleLine2 || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, titleLine2: e.target.value },
                        })
                      }
                      placeholder="e.g. Your Brand"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Highlighted Word / Italics Ending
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
                      placeholder="e.g. Unforgettable."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Hero Description Paragraph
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

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Primary Button Text
                    </label>
                    <input
                      type="text"
                      value={content.hero?.exploreBtnText || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, exploreBtnText: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Primary Button Target Anchor/URL
                    </label>
                    <input
                      type="text"
                      value={content.hero?.exploreBtnLink || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, exploreBtnLink: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Secondary Button Text (Video Modal)
                    </label>
                    <input
                      type="text"
                      value={content.hero?.videoBtnText || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, videoBtnText: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Watch Video File (Cloudinary Video Upload / MP4 / YouTube URL)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      {/* Video Preview Box */}
                      <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0 flex items-center justify-center">
                        {content.hero?.videoUrl ? (
                          <video
                            src={content.hero.videoUrl}
                            className="w-full h-full object-cover"
                            muted
                            playsInline
                          />
                        ) : (
                          <Video className="w-6 h-6 text-stone-400" />
                        )}
                      </div>

                      {/* Video URL input and upload button */}
                      <div className="flex-1 w-full space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={content.hero?.videoUrl || ""}
                            onChange={(e) =>
                              setContent({
                                ...content,
                                hero: { ...content.hero, videoUrl: e.target.value },
                              })
                            }
                            placeholder="Enter video URL or upload MP4/WebM video"
                            className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                          />

                          {/* Video file input trigger */}
                          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103B25] text-white hover:bg-[#0c2f1d] text-xs font-semibold cursor-pointer shrink-0 transition-colors">
                            {uploadingVideo ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Uploading...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="w-3.5 h-3.5" />
                                <span>Upload Video</span>
                              </>
                            )}
                            <input
                              type="file"
                              accept="video/*"
                              disabled={uploadingVideo}
                              onChange={handleVideoUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <p className="text-[11px] text-stone-500">
                          Directly upload MP4/WebM videos (up to 50MB) to Cloudinary or paste any video/embed link.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Main Hero Banner Image (Slide 1)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      {/* Image Preview Box */}
                      <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0 flex items-center justify-center">
                        {content.hero?.bannerImage ? (
                          <img
                            src={content.hero.bannerImage}
                            alt="Hero Banner Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-stone-400" />
                        )}
                      </div>

                      {/* URL input and upload button */}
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
                            placeholder="Enter image URL or upload from device"
                            className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                          />

                          {/* File input trigger */}
                          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103B25] text-white hover:bg-[#0c2f1d] text-xs font-semibold cursor-pointer shrink-0 transition-colors">
                            {uploadingImage ? (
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
                              disabled={uploadingImage}
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <p className="text-[11px] text-stone-500">
                          Primary banner image (Slide 1). Click <strong>Upload</strong> to upload directly to Cloudinary.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Additional Slides Customization (Slide 2, Slide 3, Slide 4) */}
                  {[0, 1, 2].map((idx) => {
                    const slideNumber = idx + 2;
                    const slidesList = content.hero?.slides || [];
                    const slideData = slidesList[idx + 1] || {};
                    const slideImagesList = content.hero?.slideImages || [
                      "/images/hero/hero-slide-2.jpg",
                      "/images/hero/hero-slide-3.jpg",
                      "/images/hero/hero-slide-4.jpg",
                    ];
                    const currentImg = slideData.image || slideImagesList[idx] || "";

                    const updateSlideField = (field, val) => {
                      const updatedSlides = [...slidesList];
                      // Ensure slots 0, 1, 2, 3 exist
                      while (updatedSlides.length < 4) {
                        updatedSlides.push({});
                      }
                      // Slide 0 syncs with main hero
                      updatedSlides[0] = {
                        badge: content.hero?.badge || "Corporate Gifting Solutions",
                        titleLine1: content.hero?.titleLine1 || "Gifts That Make",
                        titleLine2: content.hero?.titleLine2 || "Your Brand",
                        titleHighlight: content.hero?.titleHighlight || "Unforgettable.",
                        description: content.hero?.description || "",
                        image: content.hero?.bannerImage || "/images/hero/hero-banner-main.jpg",
                      };
                      updatedSlides[idx + 1] = {
                        ...updatedSlides[idx + 1],
                        [field]: val,
                      };

                      const updatedSlideImages = [...slideImagesList];
                      if (field === "image") {
                        updatedSlideImages[idx] = val;
                      }

                      setContent({
                        ...content,
                        hero: {
                          ...content.hero,
                          slides: updatedSlides,
                          slideImages: updatedSlideImages,
                        },
                      });
                    };

                    return (
                      <div key={idx} className="md:col-span-2 pt-6 border-t-2 border-stone-100 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-[#103B25] flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-[#103B25]/10 text-[#103B25] inline-flex items-center justify-center text-xs font-bold">
                              {slideNumber}
                            </span>
                            Slide {slideNumber} Custom Content & Banner
                          </h4>
                          <span className="text-[11px] text-stone-500 font-medium">Carousel Slide {slideNumber} of 4</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-stone-50/70 p-4 rounded-2xl border border-stone-200/80">
                          <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                              Slide {slideNumber} Badge
                            </label>
                            <input
                              type="text"
                              value={slideData.badge || ""}
                              onChange={(e) => updateSlideField("badge", e.target.value)}
                              placeholder={`e.g. ${idx === 0 ? "Curated Welcome Kits" : idx === 1 ? "Premium Combos & Tech" : "Festive & Celebration Hampers"}`}
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#103B25]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                              Slide {slideNumber} Highlight Word (Italic)
                            </label>
                            <input
                              type="text"
                              value={slideData.titleHighlight || ""}
                              onChange={(e) => updateSlideField("titleHighlight", e.target.value)}
                              placeholder="e.g. Swag Kits."
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#103B25]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                              Slide {slideNumber} Title Line 1
                            </label>
                            <input
                              type="text"
                              value={slideData.titleLine1 || ""}
                              onChange={(e) => updateSlideField("titleLine1", e.target.value)}
                              placeholder="e.g. Welcome New Talent"
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#103B25]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                              Slide {slideNumber} Title Line 2
                            </label>
                            <input
                              type="text"
                              value={slideData.titleLine2 || ""}
                              onChange={(e) => updateSlideField("titleLine2", e.target.value)}
                              placeholder="e.g. With Premium"
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#103B25]"
                            />
                          </div>

                          <div className="md:col-span-2">
                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                              Slide {slideNumber} Description Paragraph
                            </label>
                            <textarea
                              rows={2}
                              value={slideData.description || ""}
                              onChange={(e) => updateSlideField("description", e.target.value)}
                              placeholder="Brief description matching this slide's products and messaging..."
                              className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#103B25]"
                            />
                          </div>

                          {/* Image Box */}
                          <div className="md:col-span-2">
                            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                              Slide {slideNumber} Background Image
                            </label>
                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                              <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0 flex items-center justify-center">
                                {currentImg ? (
                                  <img
                                    src={currentImg}
                                    alt={`Hero Slide ${slideNumber}`}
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
                                    value={currentImg}
                                    onChange={(e) => updateSlideField("image", e.target.value)}
                                    placeholder={`Enter image URL or upload for Slide ${slideNumber}`}
                                    className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#103B25]"
                                  />

                                  <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103B25] text-white hover:bg-[#0c2f1d] text-xs font-semibold cursor-pointer shrink-0 transition-colors">
                                    {uploadingSlideIndex === idx ? (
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
                                      disabled={uploadingSlideIndex === idx}
                                      onChange={(e) => handleSlideImageUpload(e, idx)}
                                      className="hidden"
                                    />
                                  </label>
                                </div>
                                <p className="text-[11px] text-stone-500">
                                  Upload image for Slide {slideNumber} directly to Cloudinary or paste external URL.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. WHY CHOOSE US TAB */}
            {activeTab === "why-choose" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">Why Choose REVORG Section</h3>
                  <p className="text-xs text-stone-500">
                    Manage the value propositions and the 6 feature badges shown on homepage.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Section Heading
                    </label>
                    <input
                      type="text"
                      value={content.whyChooseUs?.heading || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          whyChooseUs: { ...content.whyChooseUs, heading: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      CTA Button Text
                    </label>
                    <input
                      type="text"
                      value={content.whyChooseUs?.ctaText || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          whyChooseUs: { ...content.whyChooseUs, ctaText: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Description Subtitle
                    </label>
                    <textarea
                      rows={2}
                      value={content.whyChooseUs?.description || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          whyChooseUs: { ...content.whyChooseUs, description: e.target.value },
                        })
                      }
                      className="w-full text-xs p-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Feature Highlights (Cards)
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const feats = content.whyChooseUs?.features || [];
                        setContent({
                          ...content,
                          whyChooseUs: {
                            ...content.whyChooseUs,
                            features: [...feats, { title: "New Feature", iconName: "Gem" }],
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#103B25] font-semibold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Feature Card</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {(content.whyChooseUs?.features || []).map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-2 justify-between"
                      >
                        <input
                          type="text"
                          value={feat.title}
                          onChange={(e) => {
                            const updated = [...content.whyChooseUs.features];
                            updated[idx].title = e.target.value;
                            setContent({
                              ...content,
                              whyChooseUs: { ...content.whyChooseUs, features: updated },
                            });
                          }}
                          className="flex-1 text-xs px-2.5 py-1.5 bg-white rounded-lg border border-stone-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = content.whyChooseUs.features.filter((_, i) => i !== idx);
                            setContent({
                              ...content,
                              whyChooseUs: { ...content.whyChooseUs, features: updated },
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

            {/* 3. HOW IT WORKS TAB */}
            {activeTab === "how-it-works" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">How It Works Steps</h3>
                  <p className="text-xs text-stone-500">
                    Customize the 3 sequential steps that explain the corporate gifting ordering flow.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Badge Text
                    </label>
                    <input
                      type="text"
                      value={content.howItWorks?.badge || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          howItWorks: { ...content.howItWorks, badge: e.target.value },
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
                      value={content.howItWorks?.title || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          howItWorks: { ...content.howItWorks, title: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={content.howItWorks?.subtitle || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          howItWorks: { ...content.howItWorks, subtitle: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Process Steps
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const st = content.howItWorks?.steps || [];
                        setContent({
                          ...content,
                          howItWorks: {
                            ...content.howItWorks,
                            steps: [...st, { title: "Step Title", desc: "Step explanation here..." }],
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#103B25] font-semibold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Step</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(content.howItWorks?.steps || []).map((step, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-stone-50 rounded-xl border border-stone-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between"
                      >
                        <span className="text-xs font-bold text-stone-400 bg-white px-2.5 py-1 rounded-md border border-stone-200">
                          0{idx + 1}
                        </span>
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                          <input
                            type="text"
                            value={step.title}
                            placeholder="Step Title"
                            onChange={(e) => {
                              const updated = [...content.howItWorks.steps];
                              updated[idx].title = e.target.value;
                              setContent({
                                ...content,
                                howItWorks: { ...content.howItWorks, steps: updated },
                              });
                            }}
                            className="text-xs px-3 py-2 bg-white rounded-lg border border-stone-200"
                          />
                          <input
                            type="text"
                            value={step.desc}
                            placeholder="Step Description"
                            onChange={(e) => {
                              const updated = [...content.howItWorks.steps];
                              updated[idx].desc = e.target.value;
                              setContent({
                                ...content,
                                howItWorks: { ...content.howItWorks, steps: updated },
                              });
                            }}
                            className="text-xs px-3 py-2 bg-white rounded-lg border border-stone-200"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = content.howItWorks.steps.filter((_, i) => i !== idx);
                            setContent({
                              ...content,
                              howItWorks: { ...content.howItWorks, steps: updated },
                            });
                          }}
                          className="text-stone-400 hover:text-red-600 p-1 self-end sm:self-center"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. FAQS TAB */}
            {activeTab === "faqs" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-stone-900">Frequently Asked Questions</h3>
                    <p className="text-xs text-stone-500">
                      Add, update or delete questions displayed in the accordion on homepage.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const faqsList = content.faqs || [];
                      setContent({
                        ...content,
                        faqs: [
                          ...faqsList,
                          {
                            q: "What is the delivery timeline for orders?",
                            a: "Standard customized orders take between 5 to 7 days.",
                          },
                        ],
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#103B25] text-white hover:bg-[#0c2f1d] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New FAQ</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {(content.faqs || []).map((faq, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-3 relative group"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide">
                          Question #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = content.faqs.filter((_, i) => i !== idx);
                            setContent({ ...content, faqs: updated });
                          }}
                          className="text-stone-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <input
                        type="text"
                        value={faq.q}
                        placeholder="Enter the question here..."
                        onChange={(e) => {
                          const updated = [...content.faqs];
                          updated[idx].q = e.target.value;
                          setContent({ ...content, faqs: updated });
                        }}
                        className="w-full text-xs font-semibold px-3 py-2 bg-white rounded-lg border border-stone-200 focus:outline-none focus:border-[#103B25]"
                      />

                      <textarea
                        rows={2}
                        value={faq.a}
                        placeholder="Enter the detailed answer..."
                        onChange={(e) => {
                          const updated = [...content.faqs];
                          updated[idx].a = e.target.value;
                          setContent({ ...content, faqs: updated });
                        }}
                        className="w-full text-xs p-3 bg-white rounded-lg border border-stone-200 focus:outline-none focus:border-[#103B25]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. CTA SECTION TAB */}
            {activeTab === "cta" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="text-base font-semibold text-stone-900">
                    Lead Quote / Call To Action Section
                  </h3>
                  <p className="text-xs text-stone-500">
                    Controls the dark green Quote Box heading, tagline and feature checklist near the footer.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Eyebrow Badge
                    </label>
                    <input
                      type="text"
                      value={content.ctaSection?.badge || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          ctaSection: { ...content.ctaSection, badge: e.target.value },
                        })
                      }
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#103B25]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Main Heading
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
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Trust Points Checklist
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const pts = content.ctaSection?.points || [];
                        setContent({
                          ...content,
                          ctaSection: {
                            ...content.ctaSection,
                            points: [...pts, "New Trust Feature"],
                          },
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#103B25] font-semibold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Point</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(content.ctaSection?.points || []).map((pt, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-2 justify-between"
                      >
                        <input
                          type="text"
                          value={pt}
                          onChange={(e) => {
                            const updated = [...content.ctaSection.points];
                            updated[idx] = e.target.value;
                            setContent({
                              ...content,
                              ctaSection: { ...content.ctaSection, points: updated },
                            });
                          }}
                          className="flex-1 text-xs px-2.5 py-1.5 bg-white rounded-lg border border-stone-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = content.ctaSection.points.filter((_, i) => i !== idx);
                            setContent({
                              ...content,
                              ctaSection: { ...content.ctaSection, points: updated },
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
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default function AdminHomepagePage() {
  return (
    <Suspense
      fallback={
        <AdminLayout title="Homepage Customizer" breadcrumbs={["Admin", "Homepage"]}>
          <div className="bg-white p-12 rounded-3xl border border-[#E9E1D2] text-center text-xs text-stone-500">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#103B25]" />
            Loading homepage customizer...
          </div>
        </AdminLayout>
      }
    >
      <HomepageCustomizerContent />
    </Suspense>
  );
}
