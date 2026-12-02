"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Sparkles,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  Upload,
  ArrowRight,
  ExternalLink,
  Tag,
} from "lucide-react";
import { toast } from "react-hot-toast";
import AdminLayout from "@/components/admin/AdminLayout";
import BlogEditor from "@/components/admin/BlogEditor";
import { blogService } from "@/services/blogService";
import { uploadService } from "@/services/uploadService";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    coverImage: "/images/hero/hero-banner-main.jpg",
    videoUrl: "",
    category: "Corporate Gifting",
    tags: "Corporate Gifting, Welcome Kits, Swag",
    faqs: [],
    readTime: "4 min read",
    status: "Published",
    featured: false,
  });

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const data = await blogService.getAllBlogsAdmin();
      setBlogs(data || []);
    } catch (err) {
      toast.error("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const handleOpenCreate = () => {
    setEditingBlog(null);
    setFormData({
      title: "",
      slug: "",
      excerpt: "",
      content: "<p>Write your article here...</p>",
      coverImage: "/images/hero/hero-banner-main.jpg",
      videoUrl: "",
      category: "Corporate Gifting",
      tags: "Corporate Gifting, Welcome Kits, Luxury",
      faqs: [],
      readTime: "4 min read",
      status: "Published",
      featured: false,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title || "",
      slug: blog.slug || "",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      coverImage: blog.coverImage || "/images/hero/hero-banner-main.jpg",
      videoUrl: blog.videoUrl || "",
      category: blog.category || "Corporate Gifting",
      tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : (blog.tags || ""),
      faqs: Array.isArray(blog.faqs) ? blog.faqs : [],
      readTime: blog.readTime || "4 min read",
      status: blog.status || "Published",
      featured: Boolean(blog.featured),
    });
    setModalOpen(true);
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const res = await uploadService.uploadImage(file);
      if (res?.url) {
        setFormData((prev) => ({ ...prev, coverImage: res.url }));
        toast.success("Cover image uploaded!");
      }
    } catch (err) {
      toast.error("Image upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingVideo(true);
      const res = await uploadService.uploadVideo(file);
      if (res?.url) {
        setFormData((prev) => ({ ...prev, videoUrl: res.url }));
        toast.success("Blog video uploaded to Cloudinary!");
      }
    } catch (err) {
      toast.error(err.message || "Video upload failed");
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Please enter a blog title");
      return;
    }
    if (!formData.content.trim() || formData.content === "<p><br></p>") {
      toast.error("Please write blog content using the editor");
      return;
    }

    setSaving(true);
    try {
      if (editingBlog) {
        await blogService.updateBlog(editingBlog._id || editingBlog.slug, formData);
        toast.success("Blog updated successfully!");
      } else {
        await blogService.createBlog(formData);
        toast.success("Blog published successfully!");
      }
      setModalOpen(false);
      loadBlogs();
    } catch (err) {
      toast.error(err.message || "Failed to save blog");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      await blogService.deleteBlog(id);
      toast.success("Blog deleted");
      loadBlogs();
    } catch (err) {
      toast.error("Failed to delete blog");
    }
  };

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout title="Blogs & Editorial" breadcrumbs={["Admin", "Blogs"]}>
      <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0b351e] bg-[#0b351e]/10 px-3 py-1 rounded-full">
            Content Marketing
          </span>
          <h1 className="text-2xl font-serif text-stone-900 mt-2">
            Blogs &amp; Editorial Manager
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Write, customize, and publish rich corporate gifting articles with React Quill visual editor.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b351e] hover:bg-[#145a32] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex items-center justify-between gap-4 bg-white p-4 rounded-xl border border-stone-200">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search blogs by title or category..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-lg bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#0b351e]"
          />
        </div>

        <div className="text-xs text-stone-500 font-medium">
          Total Articles: <span className="font-semibold text-stone-800">{blogs.length}</span>
        </div>
      </div>

      {/* Blog Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-xs text-stone-400">Loading editorial blogs...</div>
      ) : filteredBlogs.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-stone-200 text-center">
          <BookOpen className="w-10 h-10 text-stone-300 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-stone-800">No blogs found</h3>
          <p className="text-xs text-stone-500 mt-1">Start by clicking &quot;Write New Article&quot;.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <div
              key={blog._id || blog.slug}
              className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Cover Image */}
                <div className="relative aspect-16/9 w-full bg-stone-100 overflow-hidden">
                  <Image
                    src={blog.coverImage || "/images/hero/hero-banner-main.jpg"}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized={(blog.coverImage || "").startsWith("http")}
                  />
                  <div className="absolute top-3 left-3 bg-[#0b351e]/85 backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {blog.category || "General"}
                  </div>
                  <div
                    className={`absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      blog.status === "Published"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {blog.status}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] text-stone-400 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {blog.readTime || "4 min"}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />{" "}
                      {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-semibold text-stone-900 group-hover:text-[#0b351e] transition-colors line-clamp-2 leading-snug">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                    {blog.excerpt || "No excerpt provided."}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-5 py-3.5 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
                <Link
                  href={`/blog/${blog.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0b351e] hover:underline"
                >
                  <span>Preview</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(blog)}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-[#0b351e] hover:bg-stone-200 transition-colors cursor-pointer"
                    title="Edit blog"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id || blog.slug, blog.title)}
                    className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Delete blog"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]">
            {/* Modal Top Bar */}
            <div className="px-6 py-4 bg-[#0b351e] text-white flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-lg font-serif">
                  {editingBlog ? "Edit Article" : "Write & Publish New Article"}
                </h3>
                <p className="text-xs text-white/70">
                  Compose high-converting corporate gifting articles with rich formatting.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-white/70 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            {/* Modal Form Scrollable Body */}
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. 10 Luxury Onboarding Ideas for 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                    URL Slug (Optional - auto generated)
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. 10-luxury-onboarding-ideas-2026"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g. Employee Experience, Trends"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                    Estimated Read Time
                  </label>
                  <input
                    type="text"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    placeholder="e.g. 4 min read"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                    Publish Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs bg-white"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                  Cover Image URL / Upload
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={formData.coverImage}
                    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                    placeholder="/images/hero/hero-banner-main.jpg or Cloudinary URL"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs"
                  />
                  <label className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 font-medium cursor-pointer flex items-center gap-1.5 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? "Uploading..." : "Upload Cover"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      className="hidden"
                      disabled={uploadingImage}
                    />
                  </label>
                </div>
              </div>

              {/* Blog Video (Fast Lazy-Loaded YouTube / MP4) */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                  Blog Video URL / Upload (Optional — YouTube / MP4, Fast Lazy-Loaded)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={formData.videoUrl || ""}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=... or upload MP4/WebM"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs"
                  />
                  <label className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 font-medium cursor-pointer flex items-center gap-1.5 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingVideo ? "Uploading..." : "Upload Video"}</span>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      className="hidden"
                      disabled={uploadingVideo}
                    />
                  </label>
                </div>
                <p className="text-[10px] text-stone-500 mt-1">
                  Uses click-to-play lazy loading so page speed &amp; response time stay fast even with videos.
                </p>
              </div>

              {/* Excerpt / Summary */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                  Short Excerpt / Meta Description (SEO)
                </label>
                <textarea
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Brief 1-2 sentence preview for search results and social cards..."
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs resize-none"
                />
              </div>

              {/* React Quill Rich Text Editor */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                  Article Body (Rich Text Editor - React Quill) *
                </label>
                <BlogEditor
                  value={formData.content}
                  onChange={(val) => setFormData({ ...formData, content: val })}
                  placeholder="Draft your story, insert headings, quotes, bullet points, and links..."
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="Corporate Gifting, Welcome Kits, Employee Retention"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-[#0b351e] text-xs"
                />
              </div>

              {/* Dynamic Blog FAQs */}
              <div className="pt-3 border-t border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700">
                      Blog FAQs (Shown on Article Page as &lt;h3&gt; &amp; &lt;p&gt;)
                    </label>
                    <p className="text-[10px] text-stone-500">
                      Add as many FAQs as needed for this blog post.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        faqs: [...(prev.faqs || []), { question: "", answer: "" }],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0b351e] text-white text-[11px] font-semibold hover:bg-[#145a32] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add FAQ
                  </button>
                </div>

                {(formData.faqs || []).map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-2 relative"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase text-[#0b351e]">
                        FAQ #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            faqs: (prev.faqs || []).filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-red-600 hover:text-red-700 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={faq.question || ""}
                      onChange={(e) => {
                        const updated = [...(formData.faqs || [])];
                        updated[idx] = { ...updated[idx], question: e.target.value };
                        setFormData({ ...formData, faqs: updated });
                      }}
                      placeholder="FAQ Question (rendered as <h3>)"
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs focus:outline-none focus:border-[#0b351e]"
                    />
                    <textarea
                      rows={2}
                      value={faq.answer || ""}
                      onChange={(e) => {
                        const updated = [...(formData.faqs || [])];
                        updated[idx] = { ...updated[idx], answer: e.target.value };
                        setFormData({ ...formData, faqs: updated });
                      }}
                      placeholder="FAQ Answer (rendered as <p>)"
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs focus:outline-none focus:border-[#0b351e]"
                    />
                  </div>
                ))}
              </div>

              {/* Bottom Buttons */}
              <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-medium hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-[#0b351e] hover:bg-[#145a32] text-white font-semibold flex items-center gap-2 cursor-pointer shadow-xs disabled:opacity-50"
                >
                  <span>{saving ? "Saving..." : editingBlog ? "Update Article" : "Publish Article"}</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </AdminLayout>
  );
}
