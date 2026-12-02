"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { toast } from "react-hot-toast";
import { enquiryService } from "@/services/enquiryService";

export default function QuoteSection({ data }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    quantity: "50-100",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const badge = data?.badge || "Custom Corporate Orders";
  const title = data?.title || "Get a Quote for Your Corporate Gifting Needs.";
  const description =
    data?.description ||
    "From bespoke onboarding boxes to grand festival hampers, let us craft premium gifting experiences tailored to your brand identity and budget.";
  const points =
    data?.points && data.points.length > 0
      ? data.points
      : ["Custom Logo Branding", "Bulk Pricing Tiers"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, phone: digitsOnly });
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.phone || formData.phone.length !== 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    setSubmitting(true);
    try {
      await enquiryService.submitEnquiry(formData);
      setSubmitting(false);
      setSuccess(true);
      toast.success("Quote request received! We will contact you soon.");
    } catch (err) {
      setSubmitting(false);
      toast.error(err.message || "Failed to submit quote enquiry");
    }
  };

  return (
    <section id="quote" className="w-full bg-[#f0eadf] py-14 border-t border-[#e2d9ca]">
      <Container>
        <div className="bg-[#0b351e] rounded-3xl text-white p-8 md:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          {/* Left Info */}
          <div className="lg:col-span-6 z-10">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c5b99f]">
              {badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif !text-white tracking-tight mt-2 mb-4 leading-tight">
              {title}
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-md font-sans mb-6">
              {description}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-white/80">
              {points.map((pt, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c5b99f]" /> {pt}
                </span>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6 z-10">
            {success ? (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20">
                <CheckCircle2 className="w-10 h-10 text-[#c5b99f] mx-auto mb-3" />
                <h4 className="text-lg font-serif">Thank You for Reaching Out!</h4>
                <p className="text-xs text-white/80 mt-2">
                  Our corporate gifting specialist has received your requirements and will reach out with a personalized catalog within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-4 text-xs underline text-[#c5b99f]"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-white/90 mb-1">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full text-xs px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-white/90 mb-1">Work Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rahul@company.com"
                      className="w-full text-xs px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-white/90 mb-1">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company Pvt Ltd"
                      className="w-full text-xs px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-white/90 mb-1">
                      Phone / WhatsApp * <span className="text-white/60 font-normal">(10 digits)</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="7303232223"
                      className="w-full text-xs px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="quote-quantity" className="block text-[11px] font-medium text-white/90 mb-1">Estimated Quantity</label>
                    <select
                      id="quote-quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full text-xs px-3 py-2 rounded-lg bg-[#0b351e] border border-white/20 text-white focus:outline-none focus:border-white"
                    >
                      <option value="25-50">25 – 50 units</option>
                      <option value="50-100">50 – 100 units</option>
                      <option value="100-500">100 – 500 units</option>
                      <option value="500+">500+ units</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-white/90 mb-1">Requirement Notes</label>
                  <textarea
                    name="message"
                    rows={2}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about the occasion, deadline or preferred items..."
                    className="w-full text-xs px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="md"
                  className="w-full"
                  disabled={submitting}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  {submitting ? "Submitting..." : "Request Proposal & Pricing"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
