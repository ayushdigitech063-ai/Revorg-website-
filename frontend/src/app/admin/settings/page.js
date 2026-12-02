"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { initialAdminSettings } from "@/data/adminEnquiries";
import { Save, CheckCircle2, MessageCircle, Phone, Mail, MapPin, RefreshCw } from "lucide-react";
import { contactInfoService } from "@/services/contactInfoService";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(initialAdminSettings);
  const [contactDoc, setContactDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const doc = await contactInfoService.getAdminContent();
        if (doc) {
          setContactDoc(doc);
          if (doc.contactInfo) {
            setSettings((prev) => ({
              ...prev,
              general: {
                ...prev.general,
                contactEmail: doc.contactInfo.email || prev.general.contactEmail,
                contactPhone: doc.contactInfo.phone || prev.general.contactPhone,
                whatsappNumber: doc.contactInfo.whatsappNumber || prev.general.whatsappNumber,
                headquarters: doc.contactInfo.address || prev.general.headquarters,
                businessHours: doc.contactInfo.businessHours || prev.general.businessHours,
              },
            }));
          }
        }
      } catch (err) {
        console.error("Failed to load live contact settings:", err);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const updatedContactInfo = {
        ...(contactDoc?.contactInfo || {}),
        email: settings.general.contactEmail,
        phone: settings.general.contactPhone,
        whatsappNumber: settings.general.whatsappNumber,
        address: settings.general.headquarters,
        businessHours: settings.general.businessHours,
      };

      await contactInfoService.updateContent({
        ...(contactDoc || {}),
        contactInfo: updatedContactInfo,
      });

      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("revorg_contact_updated", {
            detail: updatedContactInfo,
          })
        );
      }

      setSaved(true);
      toast.success("Settings & WhatsApp number updated and live!");
      setTimeout(() => setSaved(false), 3500);
    } catch (err) {
      console.error("Failed to save settings:", err);
      toast.error(err.message || "Failed to save settings to server");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Global Admin Settings" breadcrumbs={["Admin", "Settings"]}>
      <form onSubmit={handleSave} className="space-y-6 font-sans text-xs">
        {/* Status notification */}
        {saved && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings, WhatsApp number, email, and address updated live across the website!</span>
          </div>
        )}

        {/* 1. Brand & Company Info */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E1D2] shadow-xs space-y-4">
          <div className="border-b border-[#E9E1D2] pb-3 mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-serif font-bold text-[#103B25]">
                Brand, Contact &amp; WhatsApp Profile
              </h3>
              <p className="text-xs text-[#77766D]">
                Live WhatsApp chat button, support phone, email, and office address across the website
              </p>
            </div>
            {loading && <RefreshCw className="w-4 h-4 animate-spin text-[#103B25]" />}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">
                Company Website Name
              </label>
              <input
                type="text"
                value={settings.general.siteName}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general: { ...settings.general, siteName: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">
                Support / Sales Email
              </label>
              <div className="relative flex items-center">
                <Mail className="w-3.5 h-3.5 text-stone-400 absolute left-3 pointer-events-none" />
                <input
                  type="email"
                  value={settings.general.contactEmail}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      general: { ...settings.general, contactEmail: e.target.value },
                    })
                  }
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">
                Phone Number (Call Support)
              </label>
              <div className="relative flex items-center">
                <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={settings.general.contactPhone || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      general: { ...settings.general, contactPhone: e.target.value },
                    })
                  }
                  placeholder="+91 73032 32223"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">
                WhatsApp Number (Floating Chat Button)
              </label>
              <div className="relative flex items-center">
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366] absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={settings.general.whatsappNumber || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      general: { ...settings.general, whatsappNumber: e.target.value },
                    })
                  }
                  placeholder="917303232223"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
                />
              </div>
              <p className="text-[10px] text-[#77766D] mt-1">
                Use 10 digits (e.g. 7303232223) or with country code (917303232223).
              </p>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#17251B] mb-1">
              Studio / Warehouse Headquarters Address
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={settings.general.headquarters}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general: { ...settings.general, headquarters: e.target.value },
                  })
                }
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
          </div>
        </div>

        {/* 2. Operations & SLA Rules */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E1D2] shadow-xs space-y-4">
          <div className="border-b border-[#E9E1D2] pb-3 mb-4">
            <h3 className="text-base font-serif font-bold text-[#103B25]">Operations &amp; Delivery SLAs</h3>
            <p className="text-xs text-[#77766D]">Fulfillment timelines, currency settings, and default parameters</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">Default Currency</label>
              <input
                type="text"
                value={settings.operational.defaultCurrency}
                readOnly
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] bg-[#F8F3E9] text-[#77766D]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">Default MOQ</label>
              <input
                type="number"
                value={settings.operational.standardMoq}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    operational: { ...settings.operational, standardMoq: Number(e.target.value) },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">Quote Response SLA</label>
              <input
                type="text"
                value={settings.operational.quoteResponseTime}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    operational: { ...settings.operational, quoteResponseTime: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || loading}
            className="inline-flex items-center gap-2 bg-[#103B25] hover:bg-[#174F32] text-white font-semibold text-xs px-7 py-3 rounded-full transition-colors shadow-md cursor-pointer disabled:opacity-50"
          >
            {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{saving ? "Saving..." : "Save Admin Configurations"}</span>
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
