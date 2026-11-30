import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";

export const metadata = {
  title: "Privacy Policy – REVORG Corporate Solutions",
  description: "REVORG privacy policy: How we handle corporate client information, employee delivery addresses, and data protection.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar />

      <main className="py-16 sm:py-20">
        <Container>
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#e4ddcf] shadow-sm space-y-6">
            <div className="border-b border-[#e4ddcf] pb-6">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0b351e] bg-[#0b351e]/10 px-3 py-1 rounded-full">
                Data Privacy
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#0b351e] font-bold mt-3">
                Privacy Policy
              </h1>
              <p className="text-xs text-stone-500 mt-1">
                Last updated: January 2026 &bull; REVORG Corporate Solutions Pvt Ltd
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">1. Confidentiality of Employee Delivery Data</h2>
                <p>
                  We understand that employee personal addresses and contact details are sensitive confidential assets. Address lists shared for remote onboarding shipments are strictly encrypted, used exclusively for carrier delivery fulfillment, and never shared or sold.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">2. Information We Collect</h2>
                <p>
                  When requesting corporate quotations or using our AI assistant, we collect business contact details such as name, company name, corporate email address, and telephone number to prepare estimates and fulfill orders.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">3. Data Security &amp; Retention</h2>
                <p>
                  All transactional information and client accounts are stored behind secure enterprise firewalls with TLS 1.3 encryption in transit. Clients may request deletion of past fulfillment recipient data at any time by contacting our security officer.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">4. Contact Us Regarding Privacy</h2>
                <p>
                  For any privacy or data protection inquiries, email our compliance team at <strong>privacy@revorg.com</strong> or <strong>corporate@revorg.com</strong>.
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
