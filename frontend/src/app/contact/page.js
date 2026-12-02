"use client";

import { useState, useEffect } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import QuoteModal from "@/components/common/QuoteModal";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Building, MessageCircle } from "lucide-react";
import { toast } from "react-hot-toast";
import { enquiryService } from "@/services/enquiryService";
import { contactInfoService } from "@/services/contactInfoService";

export default function ContactPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [contactData, setContactData] = useState(null);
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

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await contactInfoService.getPublicContent();
        if (res) {
          setContactData(res);
        }
      } catch (e) {
        console.error("Failed to load Contact content:", e);
      }
    };
    fetchContent();
  }, []);

  const hero = contactData?.hero || {
    badge: "GET IN TOUCH",
    title: "Let’s Craft Your Corporate Gifting",
    description:
      "Whether you need customized employee welcome kits, executive VIP hampers, or festive brand boxes, our team is here to assist.",
  };

  const info = contactData?.contactInfo || {
    tag: "CONTACT INFORMATION",
    title: "We’d Love to Hear From You.",
    description:
      "Reach out for bespoke quotations, product catalogs, sample box requests, or warehouse dispatch inquiries.",
    email: "Info.revorg@gmail.com",
    phone: "+91 73032 32223",
    whatsappNumber: "917303232223",
    address:
      "6904, Nabi Karim Rd. Bagichi Allauddin, Paharganj, New Delhi 110055",
    businessHours: "Monday – Saturday: 9:30 AM – 7:00 PM IST",
  };

  const whatsappDigits = (() => {
    const digits = String(info.whatsappNumber || info.phone || "917303232223").replace(/\D/g, "");
    if (digits.length === 10) return `91${digits}`;
    return digits || "917303232223";
  })();

  const formSection = contactData?.formSection || {
    badge: "SEND A DIRECT MESSAGE",
    title: "How Can We Assist Your Brand?",
    description:
      "Fill out the form below and an account manager will respond with recommendations and pricing within 4 hours.",
    submitButtonText: "Send Message",
  };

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
      toast.success("Thank you! Your message has been dispatched.");
    } catch (err) {
      setSubmitting(false);
      toast.error(err.message || "Failed to submit enquiry");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar onQuoteClick={() => setQuoteModalOpen(true)} />

      <main className="grow">
        {/* Hero Section */}
        <section className="relative w-full bg-[#0b351e] text-white py-18 lg:py-22 border-b border-[#145a32]">
          <Container className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#c5b99f] font-sans mb-3 inline-block">
              {hero.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight mb-4">
              {hero.title}
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-xl mx-auto">
              {hero.description}
            </p>
          </Container>
        </section>

        {/* Contact Grid Section */}
        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              {/* Left Column: Direct Info & Addresses */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0b351e]">
                    {info.tag}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif text-[#0b351e] mt-2 mb-4 leading-tight">
                    {info.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#77766d] leading-relaxed font-sans">
                    {info.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#e4ddcf]">
                    <div className="w-9 h-9 rounded-xl bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center shrink-0">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#17251b]">Email Our Corporate Team</h4>
                      <a href={`mailto:${info.email}`} className="text-xs text-[#0b351e] hover:underline font-medium">
                        {info.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#e4ddcf]">
                    <div className="w-9 h-9 rounded-xl bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center shrink-0">
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-semibold text-[#17251b]">Call / WhatsApp Support</h4>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <a
                          href={`tel:${String(info.phone || "+917303232223").replace(/[^+\d]/g, "")}`}
                          className="text-xs text-[#0b351e] hover:underline font-medium"
                        >
                          {info.phone}
                        </a>
                        <span className="text-[#c5b99f]">•</span>
                        <a
                          href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent("Hi REVORG Team, I would like to enquire about corporate gifting.")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#103B25] hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          Chat on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#e4ddcf]">
                    <div className="w-9 h-9 rounded-xl bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#17251b]">Headquarters & Studio</h4>
                      <p className="text-xs text-[#77766d] leading-relaxed">
                        {info.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#e4ddcf]">
                    <div className="w-9 h-9 rounded-xl bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center shrink-0">
                      <Clock className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#17251b]">Business Hours</h4>
                      <p className="text-xs text-[#77766d]">{info.businessHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Direct Contact Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#0b351e] text-white p-8 sm:p-10 rounded-3xl shadow-xl relative overflow-hidden">
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c5b99f] block mb-1">
                    {formSection.badge}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-white mb-3">
                    {formSection.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 font-sans mb-6">
                    {formSection.description}
                  </p>

                  {success ? (
                    <div className="bg-white/10 rounded-2xl p-6 text-center border border-white/20">
                      <CheckCircle2 className="w-12 h-12 text-[#c5b99f] mx-auto mb-3" />
                      <h4 className="text-xl font-serif !text-white">Message Dispatched!</h4>
                      <p className="text-xs text-white/80 mt-2 font-sans">
                        Thank you for reaching out. We have received your inquiry and our team is already reviewing your requirements.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSuccess(false)}
                        className="mt-4 text-xs underline text-[#c5b99f] cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-medium text-white/90 mb-1">Your Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Rahul Sharma"
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-white/90 mb-1">Work Email *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="rahul@company.com"
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-medium text-white/90 mb-1">Company Name *</label>
                          <input
                            type="text"
                            name="company"
                            required
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Company Pvt Ltd"
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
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
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-white/90 mb-1">Estimated Quantity</label>
                        <select
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleChange}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#0b351e] border border-white/20 text-white focus:outline-none focus:border-white"
                        >
                          <option value="25-50">25 – 50 units</option>
                          <option value="50-100">50 – 100 units</option>
                          <option value="100-250">100 – 250 units</option>
                          <option value="250-500">250 – 500 units</option>
                          <option value="500+">500+ bulk units</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-white/90 mb-1">Requirement Notes *</label>
                        <textarea
                          name="message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about the occasion, preferred products, budget, or expected timeline..."
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full mt-2 bg-[#c5b99f] hover:bg-[#d8cdb5] text-[#0b351e] font-semibold py-3 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-70 active:scale-[0.99]"
                      >
                        {submitting ? (
                          <span>Sending Request...</span>
                        ) : (
                          <>
                            <span>{formSection.submitButtonText || "Send Message"}</span>
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </div>
  );
}
