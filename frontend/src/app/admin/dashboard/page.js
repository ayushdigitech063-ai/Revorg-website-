"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  Layers,
  Inbox,
  Mail,
  MapPin,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminStatCard from "@/components/admin/AdminStatCard";
import { enquiryService } from "@/services/enquiryService";
import { cityService } from "@/services/cityService";
import { productService } from "@/services/productService";
import { categoryService } from "@/services/categoryService";

export default function AdminDashboardPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [cities, setCities] = useState([]);
  const [productsCount, setProductsCount] = useState(0);
  const [categoriesCount, setCategoriesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [enqList, cityList, prodList, catList] = await Promise.all([
          enquiryService.getEnquiries().catch(() => []),
          cityService.getCities().catch(() => []),
          productService.getProducts().catch(() => []),
          categoryService.getCategories().catch(() => []),
        ]);
        setEnquiries(enqList);
        setCities(cityList);
        setProductsCount(prodList.length);
        setCategoriesCount(catList.length);
      } catch (err) {
        console.warn("Dashboard sync error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const handleNewLead = () => {
      fetchData();
    };

    window.addEventListener("revorg_new_lead", handleNewLead);
    return () => window.removeEventListener("revorg_new_lead", handleNewLead);
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "New":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Contacted":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Completed":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <AdminLayout title="Dashboard Overview" breadcrumbs={["Admin", "Dashboard"]}>
      <div className="space-y-8 font-sans">
        {/* Real Live KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <AdminStatCard
            title="Total Catalog Products"
            value={productsCount}
            change="Active Gifting Items"
            icon={Package}
          />
          <AdminStatCard
            title="Curated Categories"
            value={categoriesCount}
            change="Storefront Collections"
            icon={Layers}
          />
          <AdminStatCard
            title="Total Inbound Enquiries"
            value={enquiries.length}
            change="Real-time Lead Capture"
            icon={Inbox}
          />
          <AdminStatCard
            title="Active SEO Cities"
            value={cities.length}
            change="Delhi NCR & Metros"
            icon={MapPin}
          />
        </div>

        {/* Quick Launch & System Status */}
        <div className="bg-gradient-to-r from-[#103B25] to-[#184F33] text-white p-6 sm:p-7 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#ecd8b0] block mb-1">
              SYSTEM LIVE & SYNCHRONIZED
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
              REVORG Enterprise Management Suite
            </h3>
            <p className="text-xs text-[#cbd8ce] mt-1 max-w-xl leading-relaxed">
              Real-time catalog and lead capture are active across your storefront and regional SEO city pages.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/admin/enquiries"
              className="bg-[#ecd8b0] text-[#103B25] hover:bg-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              Review Enquiries ({enquiries.length})
            </Link>
          </div>
        </div>

        {/* Live Real Enquiries Table */}
        <div className="bg-white rounded-3xl border border-[#E9E1D2] shadow-xs overflow-hidden">
          <div className="p-6 border-b border-[#E9E1D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-serif font-bold text-[#103B25]">
                Real-Time Inbound Leads
              </h3>
              <p className="text-xs text-[#77766D] font-sans">
                Customer submissions received directly through public quote forms
              </p>
            </div>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B25] hover:text-[#174F32] bg-[#F8F3E9] px-4 py-2 rounded-full border border-[#E9E1D2] transition-colors"
            >
              <span>Manage All Enquiries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#F8F3E9] text-[#103B25] uppercase text-[10px] tracking-wider border-b border-[#E9E1D2]">
                <tr>
                  <th className="py-3.5 px-6 font-semibold">Enquiry ID</th>
                  <th className="py-3.5 px-6 font-semibold">Client Name</th>
                  <th className="py-3.5 px-6 font-semibold">Company</th>
                  <th className="py-3.5 px-6 font-semibold">Category / Product</th>
                  <th className="py-3.5 px-6 font-semibold">Quantity</th>
                  <th className="py-3.5 px-6 font-semibold">Date</th>
                  <th className="py-3.5 px-6 font-semibold">Status</th>
                  <th className="py-3.5 px-6 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8F3E9]">
                {enquiries.length > 0 ? (
                  enquiries.map((enq) => (
                    <tr key={enq._id || enq.id} className="hover:bg-[#F8F3E9]/40 transition-colors">
                      <td className="py-4 px-6 font-mono font-medium text-[#103B25]">
                        {enq._id?.slice(-8) || enq.id || "ENQ-101"}
                      </td>
                      <td className="py-4 px-6 font-semibold text-[#17251B]">
                        {enq.name}
                        <span className="block text-[11px] text-[#77766D] font-normal">
                          {enq.email} {enq.phone ? `• ${enq.phone}` : ""}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-[#17251B] font-medium">
                        {enq.company || "Independent Client"}
                      </td>
                      <td className="py-4 px-6 text-[#77766D]">
                        {enq.category}
                      </td>
                      <td className="py-4 px-6 font-mono font-semibold text-[#103B25]">
                        {enq.quantity || 50} pcs
                      </td>
                      <td className="py-4 px-6 text-[#77766D]">
                        {enq.createdAt
                          ? new Date(enq.createdAt).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "26 Nov 2026"}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusBadge(
                            enq.status || "New"
                          )}`}
                        >
                          {enq.status || "New"}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          href="/admin/enquiries"
                          className="text-xs text-[#103B25] hover:underline font-semibold"
                        >
                          Review
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-xs text-[#77766D]">
                      No enquiries received yet. Fill the quote form on the storefront to test.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
