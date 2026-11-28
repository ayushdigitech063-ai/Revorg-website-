"use client";

import { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Building, Mail, User, Phone, Package, FileText, MapPin, Tag } from "lucide-react";
import { enquiryService } from "@/services/enquiryService";
import { cityService } from "@/services/cityService";
import toast from "react-hot-toast";

export default function QuoteModal({ isOpen, onClose, initialProduct = "", initialCity = "" }) {
  const [citiesList, setCitiesList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    location: initialCity || "",
    product: initialProduct || "",
    quantity: "50-100",
    budget: "₹500 - ₹1000 / unit",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    cityService.getCities().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setCitiesList(data);
      }
    });
  }, []);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        product: initialProduct || prev.product,
        location: initialCity || prev.location || (citiesList[0]?.name || "Delhi NCR"),
      }));
    }
  }, [isOpen, initialProduct, initialCity, citiesList]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      // Allow only numbers and limit to 10 digits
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
      toast.success("Quote request dispatched! Our team will contact you shortly.");
    } catch (err) {
      setSubmitting(false);
      toast.error(err.message || "Failed to submit quote enquiry");
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      location: initialCity || "",
      product: initialProduct || "",
      quantity: "50-100",
      budget: "₹500 - ₹1000 / unit",
      message: "",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-[#faf6ee] rounded-3xl shadow-2xl border border-[#e4ddcf] overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#0b351e] text-white p-6 sm:p-7 relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
          
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c5b99f] block mb-1">
            REVORG CORPORATE GIFTING
          </span>
          <h3 className="text-xl sm:text-2xl font-serif text-white leading-snug">
            Request an Instant Custom Quote
          </h3>
          <p className="text-xs text-white/75 mt-1 font-sans">
            Tell us your requirement and our gifting team will send custom mockups & pricing within 4 hours.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 overflow-y-auto grow">
          {success ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#0b351e]" />
              </div>
              <h4 className="text-2xl font-serif text-[#0b351e]">Quote Request Received!</h4>
              <p className="text-xs sm:text-sm text-[#77766d] max-w-sm mx-auto font-sans leading-relaxed">
                Thank you, <span className="font-semibold text-[#17251b]">{formData.name}</span>. Our corporate gifting consultant has received your brief and is preparing custom options with bulk pricing.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-[#0b351e] text-white text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-[#145a32] transition-colors cursor-pointer"
                >
                  Close & Continue Browsing
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Your Name *
                  </label>
                  <div className="relative flex items-center">
                    <User className="w-3.5 h-3.5 text-[#77766d] absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] placeholder-[#77766d]/60 focus:outline-none focus:border-[#0b351e] focus:ring-1 focus:ring-[#0b351e]"
                    />
                  </div>
                </div>

                {/* Work Email */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Work Email *
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="w-3.5 h-3.5 text-[#77766d] absolute left-3 pointer-events-none" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rahul@company.com"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] placeholder-[#77766d]/60 focus:outline-none focus:border-[#0b351e] focus:ring-1 focus:ring-[#0b351e]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Company Name */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Company Name *
                  </label>
                  <div className="relative flex items-center">
                    <Building className="w-3.5 h-3.5 text-[#77766d] absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Google / Tata / Startup"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] placeholder-[#77766d]/60 focus:outline-none focus:border-[#0b351e] focus:ring-1 focus:ring-[#0b351e]"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Contact / WhatsApp * <span className="text-[#77766d] font-normal">(10 digits)</span>
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="w-3.5 h-3.5 text-[#77766d] absolute left-3 pointer-events-none" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] placeholder-[#77766d]/60 focus:outline-none focus:border-[#0b351e] focus:ring-1 focus:ring-[#0b351e]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Product / Requirement */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Selected Product / Item
                  </label>
                  <div className="relative flex items-center">
                    <Tag className="w-3.5 h-3.5 text-[#77766d] absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      placeholder="e.g. Acoustic Walnut Charger"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] placeholder-[#77766d]/60 focus:outline-none focus:border-[#0b351e] focus:ring-1 focus:ring-[#0b351e]"
                    />
                  </div>
                </div>

                {/* City / Delivery Location Dropdown from Active Locations */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Delivery City / Region *
                  </label>
                  <div className="relative flex items-center">
                    <MapPin className="w-3.5 h-3.5 text-[#77766d] absolute left-3 pointer-events-none" />
                    <select
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] focus:outline-none focus:border-[#0b351e] cursor-pointer"
                    >
                      <option value="" disabled>Select delivery location...</option>
                      {citiesList && citiesList.length > 0 ? (
                        citiesList.map((c) => (
                          <option key={c._id || c.id || c.slug} value={c.name}>
                            {c.name} {c.state ? `(${c.state})` : ""}
                          </option>
                        ))
                      ) : (
                        <>
                          <option value="Delhi NCR">Delhi NCR</option>
                          <option value="Gurgaon (Gurugram)">Gurgaon (Gurugram)</option>
                          <option value="Noida">Noida</option>
                          <option value="Faridabad">Faridabad</option>
                          <option value="Bangalore">Bangalore</option>
                          <option value="Mumbai">Mumbai</option>
                        </>
                      )}
                      <option value="Pan India / Other Hubs">Other / Pan India Delivery</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Estimated Quantity */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Estimated Quantity
                  </label>
                  <div className="relative flex items-center">
                    <Package className="w-3.5 h-3.5 text-[#77766d] absolute left-3 pointer-events-none" />
                    <select
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] focus:outline-none focus:border-[#0b351e]"
                    >
                      <option value="25-50">25 – 50 units</option>
                      <option value="50-100">50 – 100 units</option>
                      <option value="100-250">100 – 250 units</option>
                      <option value="250-500">250 – 500 units</option>
                      <option value="500+">500+ bulk units</option>
                    </select>
                  </div>
                </div>

                {/* Budget Range */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                    Approx Budget / Unit
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] focus:outline-none focus:border-[#0b351e]"
                  >
                    <option value="Under ₹500">Under ₹500</option>
                    <option value="₹500 - ₹1000 / unit">₹500 – ₹1,000</option>
                    <option value="₹1000 - ₹2500 / unit">₹1,000 – ₹2,500</option>
                    <option value="₹2500 - ₹5000 / unit">₹2,500 – ₹5,000</option>
                    <option value="₹5000+ Luxury">₹5,000+ Luxury Tier</option>
                  </select>
                </div>
              </div>

              {/* Requirement Notes */}
              <div>
                <label className="block text-[11px] font-semibold text-[#17251b] mb-1">
                  What are you looking for? (Occasion, Products, Deadline)
                </label>
                <div className="relative">
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="e.g. Need 100 Welcome Kits for new joinees next month with custom branding on water bottles, diary and hoodie..."
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#e4ddcf] text-[#17251b] placeholder-[#77766d]/60 focus:outline-none focus:border-[#0b351e] resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 bg-[#0b351e] hover:bg-[#145a32] text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:shadow-lg disabled:opacity-70 active:scale-[0.99]"
              >
                {submitting ? (
                  <span>Sending Your Request...</span>
                ) : (
                  <>
                    <span>Submit & Get Custom Quote</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-[#77766d] pt-1 font-sans">
                🔒 We respect your privacy. No spam. You'll receive genuine catalogs and quotes only.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
