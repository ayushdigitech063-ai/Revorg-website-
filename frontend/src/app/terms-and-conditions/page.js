import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";

export const metadata = {
  title: "Terms & Conditions – REVORG Corporate Solutions",
  description: "Terms and conditions governing B2B corporate gifting orders, payments, mockups, and deliveries with REVORG.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar />

      <main className="py-16 sm:py-20">
        <Container>
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#e4ddcf] shadow-sm space-y-6">
            <div className="border-b border-[#e4ddcf] pb-6">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0b351e] bg-[#0b351e]/10 px-3 py-1 rounded-full">
                Legal Terms
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#0b351e] font-bold mt-3">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs text-stone-500 mt-1">
                Last updated: January 2026 &bull; REVORG Corporate Solutions Pvt Ltd
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">1. Quotations &amp; Order Confirmation</h2>
                <p>
                  Official corporate quotations provided by REVORG are valid for 15 business days. An order is deemed confirmed upon receipt of a formal Purchase Order (PO) or advance payment as stipulated in the commercial invoice.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">2. Digital Proofs &amp; Brand Assets</h2>
                <p>
                  Client represents and warrants that it owns or possesses the legal rights to use all company logos, trademarks, and artwork provided for customization. Production commences strictly after written email approval of digital mockups.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">3. Minimum Order Quantities (MOQ) &amp; Pricing</h2>
                <p>
                  Prices are quoted in Indian Rupees (INR) exclusive of applicable GST unless explicitly stated otherwise. Tiered volume pricing is contingent on the agreed batch quantity.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">4. Governing Law &amp; Jurisdiction</h2>
                <p>
                  All commercial agreements and terms shall be governed by and construed in accordance with the laws of India, with exclusive jurisdiction subject to the courts of New Delhi / Gautam Buddha Nagar (Noida).
                </p>
              </section>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
