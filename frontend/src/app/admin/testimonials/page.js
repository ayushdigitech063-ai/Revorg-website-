"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { miscService } from "@/services/miscService";
import { Star, Plus, Trash2, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState("");

  const [form, setForm] = useState({
    author: "",
    designation: "",
    company: "",
    text: "",
    rating: 5,
    status: "Published",
  });

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const data = await miscService.getTestimonials();
      setTestimonials(data || []);
    } catch (err) {
      console.error("Failed to load testimonials:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const showAlert = (msg) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(""), 4000);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await miscService.createTestimonial(form);
      toast.success("Testimonial added successfully!");
      setModalOpen(false);
      setForm({
        author: "",
        designation: "",
        company: "",
        text: "",
        rating: 5,
        status: "Published",
      });
      loadTestimonials();
    } catch (err) {
      toast.error(`Error: ${err.message}`);
    }
  };

  const handleDelete = async (id, author) => {
    if (confirm(`Are you sure you want to delete testimonial by "${author}"?`)) {
      try {
        await miscService.deleteTestimonial(id);
        toast.success("Testimonial deleted successfully!");
        loadTestimonials();
      } catch (err) {
        toast.error(`Error: ${err.message}`);
      }
    }
  };

  return (
    <AdminLayout title="Client Testimonials" breadcrumbs={["Admin", "Testimonials"]}>
      <div className="space-y-6 font-sans">
        {alertMsg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 text-xs font-semibold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{alertMsg}</span>
          </div>
        )}

        <div className="bg-white p-5 rounded-3xl border border-[#E9E1D2] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-serif font-bold text-[#103B25]">Customer Social Proof</h3>
            <p className="text-xs text-[#77766D]">Control which brand reviews and client stories show on the public website</p>
          </div>
          <button
            onClick={() => {
              setForm({
                author: "",
                designation: "",
                company: "",
                text: "",
                rating: 5,
                status: "Published",
              });
              setModalOpen(true);
            }}
            className="w-full sm:w-auto px-4 py-2 bg-[#103B25] hover:bg-[#174F32] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" /> Add Client Testimonial
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id || t._id}
              className="group bg-white rounded-3xl p-6 border border-[#E9E1D2] shadow-xs flex flex-col justify-between hover:border-[#103B25] hover:shadow-md transition-all relative"
            >
              <button
                onClick={() => handleDelete(t.id || t._id, t.author)}
                className="absolute top-4 right-4 p-1.5 text-gray-300 hover:text-rose-600 rounded-lg transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                title="Delete Testimonial"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div>
                <div className="flex items-center justify-between mb-3 pr-8">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                      t.status === "Published"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : "bg-gray-100 text-gray-700 border-gray-200"
                    }`}
                  >
                    {t.status || "Published"}
                  </span>
                </div>
                <p className="text-xs text-[#17251B] italic leading-relaxed mb-4">
                  “{t.text || t.feedback}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#F8F3E9] flex items-center justify-between">
                <div>
                  <h5 className="font-semibold text-xs text-[#103B25]">{t.author || t.clientName}</h5>
                  <p className="text-[11px] text-[#77766D]">{t.designation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal: Add Testimonial */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <div className="bg-white rounded-3xl border border-[#E9E1D2] shadow-2xl p-6 sm:p-8 w-full max-w-lg animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E9E1D2]">
                <h3 className="font-serif text-xl font-bold text-[#103B25]">Add Client Testimonial</h3>
                <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-700 text-lg">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#17251B] mb-1">Client / Author Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Radhika Sharma"
                      value={form.author}
                      onChange={(e) => setForm({ ...form, author: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-hidden focus:border-[#103B25]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#17251B] mb-1">Designation & Company</label>
                    <input
                      type="text"
                      placeholder="e.g. VP People, Zomato"
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-hidden focus:border-[#103B25]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#17251B] mb-1">Testimonial Review *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Enter what the client said about REVORG gifting quality, logistics, and presentation..."
                    value={form.text}
                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-hidden focus:border-[#103B25]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#17251B] mb-1">Star Rating (1 - 5)</label>
                    <select
                      value={form.rating}
                      onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-hidden focus:border-[#103B25] bg-white cursor-pointer"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                      <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                      <option value="3">⭐⭐⭐ (3 Stars)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#17251B] mb-1">Status</label>
                    <select
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-hidden focus:border-[#103B25] bg-white cursor-pointer"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#E9E1D2]">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#77766D]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold bg-[#103B25] text-white rounded-xl hover:bg-[#174F32]"
                  >
                    Publish Testimonial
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
