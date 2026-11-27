"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Plus,
  Trash2,
  ExternalLink,
  Clock,
  Building,
  CheckCircle2,
  Search,
  Globe,
  Settings2,
} from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import Button from "@/components/common/Button";
import { cityService } from "@/services/cityService";
import CitySeoModal from "@/components/admin/CitySeoModal";
import toast from "react-hot-toast";

export default function AdminCitiesPage() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [seoModalCity, setSeoModalCity] = useState(null);

  const [form, setForm] = useState({
    name: "",
    state: "Delhi NCR",
    hubAreas: "",
    deliveryDays: "24–48 Hours",
    tagline: "",
  });

  const loadCities = async () => {
    setLoading(true);
    const data = await cityService.getCities();
    setCities(data);
    setLoading(false);
  };

  useEffect(() => {
    loadCities();
  }, []);

  const handleAddCity = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    try {
      await cityService.addCity({
        name: form.name,
        state: form.state,
        hubAreas: form.hubAreas,
        deliveryDays: form.deliveryDays,
        tagline: form.tagline || `Corporate Gifting & Custom Hampers in ${form.name}`,
      });

      toast.success(`City "${form.name}" added successfully!`);
      setModalOpen(false);
      setForm({
        name: "",
        state: "Delhi NCR",
        hubAreas: "",
        deliveryDays: "24–48 Hours",
        tagline: "",
      });
      loadCities();
    } catch (err) {
      toast.error("Failed to add city");
    }
  };

  const handleDelete = async (id, name) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await cityService.deleteCity(id);
        toast.success(`City "${name}" deleted!`);
        loadCities();
      } catch (err) {
        toast.error("Failed to delete city");
      }
    }
  };

  const handleSaveSeo = async (cityId, seoPayload) => {
    try {
      await cityService.updateCitySeo(cityId, seoPayload);
      toast.success("SEO & Social Sharing configuration deployed!");
      loadCities();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save SEO configuration");
      throw err;
    }
  };

  const filtered = cities.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.state?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout
      title="City & Location Management"
      breadcrumbs={["Admin", "Cities (SEO)"]}
    >
      <div className="space-y-6">
        {/* Top Action Header */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#e4ddcf] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl font-serif text-[#0b351e] font-semibold whitespace-nowrap">
              Targeted Business Hubs ({cities.length})
            </h2>
            <p className="text-xs sm:text-sm text-[#77766d] mt-1 line-clamp-1">
              Add cities like Gurgaon, Noida, Okhla to automatically generate localized B2B SEO landing pages with auto-customized FAQs & standard catalog.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="relative w-48 sm:w-60">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#77766d]" />
              <input
                type="text"
                placeholder="Search location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#faf8f5] border border-[#e4ddcf] text-[#17251b] focus:outline-hidden focus:border-[#0b351e]"
              />
            </div>

            <Button
              variant="primary"
              onClick={() => setModalOpen(true)}
              className="!px-4 !py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap rounded-xl shadow-xs"
            >
              <Plus className="w-4 h-4" /> Add New City
            </Button>
          </div>
        </div>

        {/* Cities Table / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((city) => (
            <div
              key={city.id || city._id}
              className="bg-white rounded-2xl border border-[#e4ddcf] p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-base text-[#17251b]">
                        {city.name}
                      </h3>
                      <span className="text-[11px] font-medium text-[#77766d] uppercase tracking-wider">
                        {city.state || "India"}
                      </span>
                    </div>
                  </div>

                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {city.status || "Active"}
                  </span>
                </div>

                <p className="text-xs text-[#52524d] mt-2 mb-3 leading-relaxed line-clamp-2">
                  {city.tagline}
                </p>

                {/* Hub Areas */}
                <div className="mb-4">
                  <span className="text-[10px] font-semibold text-[#77766d] uppercase tracking-wider block mb-1.5">
                    Corporate Hubs Covered:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {city.hubAreas &&
                      city.hubAreas.map((hub, idx) => (
                        <span
                          key={idx}
                          className="bg-[#faf8f5] border border-[#e4ddcf] text-[11px] text-[#0b351e] font-medium px-2 py-0.5 rounded-md"
                        >
                          {hub}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Delivery Timeline */}
                <div className="flex items-center gap-1.5 text-xs text-[#77766d] mb-4">
                  <Clock className="w-3.5 h-3.5 text-[#0b351e]" />
                  <span>Timeline: <strong className="text-[#17251b]">{city.deliveryDays}</strong></span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#f0eae1] flex items-center justify-between gap-2">
                <button
                  onClick={() => setSeoModalCity(city)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0b351e]/5 hover:bg-[#0b351e]/10 text-[#0b351e] border border-[#0b351e]/20 text-xs font-semibold transition-all hover:border-[#0b351e]/40 shadow-2xs"
                  title="Configure Google SERP, Social OG & Rich Schemas"
                >
                  <Globe className="w-3.5 h-3.5 text-[#0b351e]" />
                  <span>Configure SEO</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <Link
                    href={`/corporate-gifting/${city.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b351e] hover:underline px-2 py-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> View
                  </Link>

                  <button
                    onClick={() => handleDelete(city.id || city._id, city.name)}
                    className="text-[#991b1b] hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    title="Delete Location"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal: Add City */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <div className="bg-white rounded-3xl border border-[#e4ddcf] shadow-2xl p-6 sm:p-8 w-full max-w-lg animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#f0eae1]">
                <h3 className="font-serif text-xl font-bold text-[#0b351e]">
                  Add New Business Location
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-gray-400 hover:text-gray-700 text-lg"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddCity} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-[#17251b] mb-1">
                    City / Region Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gurgaon (Gurugram) or Greater Noida"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e4ddcf] focus:outline-hidden focus:border-[#0b351e]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#17251b] mb-1">
                    State / Region
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Haryana, Delhi, Uttar Pradesh"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e4ddcf] focus:outline-hidden focus:border-[#0b351e]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#17251b] mb-1">
                    Key Corporate Hubs (Comma separated)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Cyber City, Golf Course Road, Udyog Vihar"
                    value={form.hubAreas}
                    onChange={(e) => setForm({ ...form, hubAreas: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e4ddcf] focus:outline-hidden focus:border-[#0b351e]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#17251b] mb-1">
                    Delivery Turnaround
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 24–48 Hours or Same Day Dispatch"
                    value={form.deliveryDays}
                    onChange={(e) => setForm({ ...form, deliveryDays: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e4ddcf] focus:outline-hidden focus:border-[#0b351e]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#17251b] mb-1">
                    Custom Tagline / SEO Meta
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Bespoke corporate welcome kits & premium employee gifting across top tech parks."
                    value={form.tagline}
                    onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e4ddcf] focus:outline-hidden focus:border-[#0b351e]"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#f0eae1]">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#77766d] hover:text-[#17251b]"
                  >
                    Cancel
                  </button>
                  <Button type="submit" variant="primary" className="!px-5 !py-2 text-xs font-semibold">
                    Create City Page
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: SEO & Social Sharing Customizer */}
        <CitySeoModal
          city={seoModalCity}
          isOpen={!!seoModalCity}
          onClose={() => setSeoModalCity(null)}
          onSave={handleSaveSeo}
        />
      </div>
    </AdminLayout>
  );
}
