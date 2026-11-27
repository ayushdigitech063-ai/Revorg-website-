"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { initialAdminSettings } from "@/data/adminEnquiries";
import { Save, CheckCircle2, Shield, Globe, Phone, Mail, Building } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(initialAdminSettings);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    toast.success("Admin settings saved successfully!");
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminLayout title="Global Admin Settings" breadcrumbs={["Admin", "Settings"]}>
      <form onSubmit={handleSave} className="space-y-6 font-sans text-xs">
        {/* Status notification */}
        {saved && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings successfully saved in local demo state!</span>
          </div>
        )}

        {/* 1. Brand & Company Info */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E1D2] shadow-xs space-y-4">
          <div className="border-b border-[#E9E1D2] pb-3 mb-4">
            <h3 className="text-base font-serif font-bold text-[#103B25]">Brand & Company Profile</h3>
            <p className="text-xs text-[#77766D]">Public identity shown across quotation sheets and invoices</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">Company Website Name</label>
              <input
                type="text"
                value={settings.general.siteName}
                onChange={(e) => setSettings({ ...settings, general: { ...settings.general, siteName: e.target.value } })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">Support / Sales Email</label>
              <input
                type="email"
                value={settings.general.contactEmail}
                onChange={(e) => setSettings({ ...settings, general: { ...settings.general, contactEmail: e.target.value } })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#17251B] mb-1">Studio / Warehouse Headquarters</label>
            <input
              type="text"
              value={settings.general.headquarters}
              onChange={(e) => setSettings({ ...settings, general: { ...settings.general, headquarters: e.target.value } })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
            />
          </div>
        </div>

        {/* 2. Operations & SLA Rules */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E1D2] shadow-xs space-y-4">
          <div className="border-b border-[#E9E1D2] pb-3 mb-4">
            <h3 className="text-base font-serif font-bold text-[#103B25]">Operations & Delivery SLAs</h3>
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
                onChange={(e) => setSettings({ ...settings, operational: { ...settings.operational, standardMoq: Number(e.target.value) } })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#17251B] mb-1">Quote Response SLA</label>
              <input
                type="text"
                value={settings.operational.quoteResponseTime}
                onChange={(e) => setSettings({ ...settings, operational: { ...settings.operational, quoteResponseTime: e.target.value } })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E1D2] focus:outline-none focus:border-[#103B25]"
              />
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#103B25] hover:bg-[#174F32] text-white font-semibold text-xs px-7 py-3 rounded-full transition-colors shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Admin Configurations</span>
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
