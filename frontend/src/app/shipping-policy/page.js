import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";

export const metadata = {
  title: "Shipping Policy – REVORG Corporate Gifting",
  description: "Learn about REVORG's pan-India delivery, doorstep shipping to multiple employee addresses, and transit timelines.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-[#faf6ee] text-[#17251b] font-sans">
      <TopBar />
      <Navbar />

      <main className="py-16 sm:py-20">
        <Container>
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#e4ddcf] shadow-sm space-y-6">
            <div className="border-b border-[#e4ddcf] pb-6">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0b351e] bg-[#0b351e]/10 px-3 py-1 rounded-full">
                Delivery Guidelines
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#0b351e] font-bold mt-3">
                Shipping &amp; Delivery Policy
              </h1>
              <p className="text-xs text-stone-500 mt-1">
                Last updated: January 2026 &bull; REVORG Corporate Solutions Pvt Ltd
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">1. Pan-India Delivery Network</h2>
                <p>
                  REVORG delivers across 19,000+ pin codes in India through trusted tier-1 logistics partners (BlueDart, Delhivery, DTDC, and FedEx). We deliver to corporate headquarters, regional offices, and directly to remote employees' doorsteps.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">2. Multi-Address Employee Dispatch</h2>
                <p>
                  For distributed remote teams, companies can provide an address CSV/Excel sheet. Our automated fulfillment center packages each gift with personalized name debossing and dispatches individual packages with live tracking links shared via SMS and email.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">3. Standard Transit Timelines</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Metro Cities (Delhi NCR, Mumbai, Bengaluru, Hyderabad):</strong> 2–3 business days post-dispatch.</li>
                  <li><strong>Tier-2 &amp; Tier-3 Cities:</strong> 4–6 business days post-dispatch.</li>
                  <li><strong>Express Priority Air Dispatch:</strong> 24–48 hours delivery available upon request.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">4. Packaging &amp; Damage Protection</h2>
                <p>
                  Every order is packed using 5-ply reinforced outer shipping cartons, premium bubble cushioning, and tamper-evident branded security tape to ensure fragile items, glass drinkware, and electronic items arrive in pristine condition.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-[#0b351e]">5. Dispatch Tracking &amp; Support</h2>
                <p>
                  Once dispatched, real-time AWB tracking numbers are uploaded to your client dashboard and emailed to the account manager. For queries, contact our logistics desk at <strong>Info.revorg@gmail.com</strong>.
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
