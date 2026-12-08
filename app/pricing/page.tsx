import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ComparisonSection } from "@/components/sections/about/comparison-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";

export const metadata: Metadata = {
  title: "Pricing — Smile Signature",
  description:
    "Every treatment plan comes with clear costs upfront. Here's what you can expect.",
};

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header theme="dark" />
      <main>
        <PricingSection variant="hero" />
        <ComparisonSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
