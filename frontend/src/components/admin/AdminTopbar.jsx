"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Bell,
  Search,
  ExternalLink,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Shield,
  Inbox,
  ArrowRight,
  Clock,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { enquiryService } from "@/services/enquiryService";
import { ourStoryService } from "@/services/ourStoryService";

export default function AdminTopbar({
  onToggleSidebar,
  title = "Dashboard",
  breadcrumbs = ["Admin", "Dashboard"],
}) {
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [ceoImage, setCeoImage] = useState("");

  useEffect(() => {
    const loadCeoImage = async () => {
      try {
        const story = await ourStoryService.getPublicContent();
        if (story?.founder?.image) {
          setCeoImage(story.founder.image);
        }
      } catch {
        // Fallback to user avatar or default founder.jpg
      }
    };
    loadCeoImage();
  }, []);

  // Load leads from enquiryService & listen for real-time leads
  useEffect(() => {
    const fetchLeads = async () => {
      const list = await enquiryService.getEnquiries();
      // Format latest 5 as notifications
      const latest = list.slice(0, 5).map((item) => ({
        id: item._id || item.id,
        title: "New Corporate Enquiry",
        company: item.company || "Enterprise Lead",
        client: item.name,
        quantity: item.quantity,
        category: item.category,
        time: item.createdAt ? new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now",
        isNew: item.status === "New",
      }));
      setNotifications(latest);
      setUnreadCount(latest.filter((n) => n.isNew).length);
    };

    fetchLeads();

    // Listen to custom live event dispatched from QuoteModal or public forms
    const handleNewLead = () => {
      fetchLeads();
    };

    window.addEventListener("revorg_new_lead", handleNewLead);
    return () => window.removeEventListener("revorg_new_lead", handleNewLead);
  }, []);

  return (
    <header className="h-20 bg-white border-b border-[#E9E1D2] px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Left Area: Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-[#17251B] hover:bg-[#F8F3E9] transition-colors cursor-pointer"
          aria-label="Toggle navigation"
        >
          <Menu className="w-5 h-5 text-[#103B25]" />
        </button>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-[#77766D] font-sans">
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="flex items-center gap-2">
                {idx > 0 && <span>/</span>}
                <span className={idx === breadcrumbs.length - 1 ? "text-[#103B25] font-semibold" : ""}>
                  {typeof crumb === "object" && crumb !== null ? crumb.label || crumb.name : crumb}
                </span>
              </span>
            ))}
          </div>
          <h1 className="text-lg sm:text-xl font-serif text-[#103B25] font-semibold truncate leading-tight">
            {title}
          </h1>
        </div>
      </div>

      {/* Right Area: Search, View Live Site, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Quick View Public Website link */}
        <Link
          href="/"
          target="_blank"
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#103B25] bg-[#F8F3E9] hover:bg-[#E9E1D2] border border-[#E9E1D2] transition-colors"
          title="Open live public website in new tab"
        >
          <span>Live Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        {/* Notifications Icon with Dynamic Badge */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#17251B] hover:bg-[#F8F3E9] transition-colors relative cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-4.5 h-4.5 text-[#103B25]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white ring-2 ring-white animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-12 w-88 bg-white border border-[#E9E1D2] rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-[#E9E1D2]">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-semibold text-[#103B25] uppercase tracking-wider">
                    Incoming Leads & Alerts
                  </h4>
                </div>
                {unreadCount > 0 && (
                  <span className="text-[10px] text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full font-bold">
                    {unreadCount} New
                  </span>
                )}
              </div>

              {/* Notification List */}
              <div className="py-2 divide-y divide-[#F8F3E9] max-h-80 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <Link
                      key={notif.id}
                      href="/admin/enquiries"
                      onClick={() => setNotifOpen(false)}
                      className={`block p-2.5 rounded-xl transition-colors ${
                        notif.isNew ? "bg-[#F8F3E9]/80 hover:bg-[#F8F3E9]" : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-xs text-[#103B25] flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${notif.isNew ? "bg-rose-500" : "bg-gray-300"}`} />
                          {notif.company}
                        </span>
                        <span className="text-[10px] text-[#77766D] flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {notif.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#474a44] line-clamp-1">
                        {notif.client} requested {notif.quantity} pcs ({notif.category})
                      </p>
                    </Link>
                  ))
                ) : (
                  <div className="py-6 text-center text-xs text-[#77766D]">
                    No new lead notifications.
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-[#E9E1D2] text-center">
                <Link
                  href="/admin/enquiries"
                  onClick={() => setNotifOpen(false)}
                  className="text-xs font-semibold text-[#103B25] hover:underline inline-flex items-center gap-1"
                >
                  View All Enquiries <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-full hover:bg-[#F8F3E9] transition-colors cursor-pointer select-none"
            aria-label="Open profile menu"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#C5B99F] bg-[#103B25]/10">
              <Image
                src={ceoImage || user?.avatar || "/images/team/founder.jpg"}
                alt={user?.name || "CEO / Admin"}
                fill
                className="object-cover"
                unoptimized={(ceoImage || user?.avatar || "").startsWith("http")}
              />
            </div>
            <div className="hidden lg:flex flex-col text-left pr-1">
              <span className="text-xs font-semibold text-[#103B25] leading-tight">
                {user?.name || "Aarav Mehra"}
              </span>
              <span className="text-[10px] text-[#77766D] leading-tight">
                {user?.role || "Super Admin"}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#77766D] hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-13 w-56 bg-white border border-[#E9E1D2] rounded-2xl shadow-xl p-2 z-50 animate-in fade-in">
              <div className="px-3 py-2 border-b border-[#E9E1D2] mb-1">
                <p className="text-xs font-semibold text-[#17251B]">{user?.name || "Aarav Mehra"}</p>
                <p className="text-[10px] text-[#77766D] truncate">{user?.email || "admin@revorg.com"}</p>
              </div>

              <div className="space-y-0.5">
                <Link
                  href="/admin/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-xs text-[#17251B] hover:bg-[#F8F3E9] rounded-xl transition-colors"
                >
                  <Settings className="w-4 h-4 text-[#77766D]" />
                  <span>Portal Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#991B1B] hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-[#991B1B]" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
