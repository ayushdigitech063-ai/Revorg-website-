import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";

export const metadata = {
  title: "Return & Replacement Policy – REVORG Corporate Gifting",
  description: "Learn about REVORG's quality guarantee, transit damage replacement, and returns policy for corporate orders.",
};

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar />

      <main className="py-16 sm:py-20">
        <Container>
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#e4ddcf] shadow-sm space-y-6">
            <div className="border-b border-[#e4ddcf] pb-6">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0b351e] bg-[#0b351e]/10 px-3 py-1 rounded-full">
                Assurance &amp; Returns
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#0b351e] font-bold mt-3">
                Return &amp; Replacement Policy
              </h1>
              <p className="text-xs text-stone-500 mt-1">
                Last updated: January 2026 &bull; REVORG Corporate Solutions Pvt Ltd
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">1. 100% Quality Assurance Guarantee</h2>
                <p>
                  Every corporate gift hamper, welcome kit, and merchandise unit undergoes a stringent 3-stage QA inspection before leaving our fulfillment center. We guarantee that all customized branding matches your approved digital mockup.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">2. Transit Damage &amp; Defective Items</h2>
                <p>
                  In the rare event of transit damage or electronic defects, notify our support team within <strong>7 days of delivery</strong> along with photographs/videos. We provide free instant replacement without question.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">3. Custom Branded Merchandise Policy</h2>
                <p>
                  Because personalized products are custom-manufactured with your company logo and brand assets, cancellations or returns are not eligible once production begins following written digital proof approval, except in cases of manufacturing flaws.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">4. How to Request a Replacement</h2>
                <p>
                  Email us at <strong>Info.revorg@gmail.com</strong> with your order reference number, consignment tracking ID, and images of the damaged unit. Replacements are expedited within 48–72 hours.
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
