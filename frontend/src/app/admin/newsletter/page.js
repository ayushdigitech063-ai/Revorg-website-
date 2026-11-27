"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { initialAdminNewsletter } from "@/data/adminEnquiries";
import { Mail, Download, CheckCircle2 } from "lucide-react";

export default function AdminNewsletterPage() {
  const [subscribers, setSubscribers] = useState(initialAdminNewsletter);

  return (
    <AdminLayout title="Newsletter Subscribers" breadcrumbs={["Admin", "Newsletter"]}>
      <div className="space-y-6 font-sans">
        <div className="bg-white p-5 rounded-3xl border border-[#E9E1D2] shadow-xs flex items-center justify-between">
          <div>
            <h3 className="text-base font-serif font-bold text-[#103B25]">Catalog & News Subscribers</h3>
            <p className="text-xs text-[#77766D]">Verified corporate email subscriptions collected from footer & popups</p>
          </div>
          <button
            type="button"
            onClick={() => alert("Exporting subscriber CSV list...")}
            className="inline-flex items-center gap-2 bg-[#103B25] hover:bg-[#174F32] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-[#E9E1D2] shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F3E9] text-[#103B25] uppercase text-[10px] tracking-wider border-b border-[#E9E1D2]">
              <tr>
                <th className="py-3.5 px-6 font-semibold">Subscriber ID</th>
                <th className="py-3.5 px-6 font-semibold">Subscriber Email</th>
                <th className="py-3.5 px-6 font-semibold">Subscription Date</th>
                <th className="py-3.5 px-6 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8F3E9]">
              {subscribers.map((s) => (
                <tr key={s.id} className="hover:bg-[#F8F3E9]/30 transition-colors">
                  <td className="py-4 px-6 font-mono text-[#103B25]">{s.id}</td>
                  <td className="py-4 px-6 font-medium text-[#17251B]">{s.email}</td>
                  <td className="py-4 px-6 text-[#77766D]">{s.date}</td>
                  <td className="py-4 px-6 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
