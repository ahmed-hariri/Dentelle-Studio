import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ProcessSection } from "@/components/sections/process-section";
import { TransformationCasesSection } from "@/components/sections/transformation/transformation-cases-section";
import { TransformationHeroSection } from "@/components/sections/transformation/transformation-hero-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";

export const metadata: Metadata = {
  title: "Transformations — Dentelle Studio",
  description:
    "No filters. No retouching. Just honest results from real patients who trusted us with their smile.",
};

export default function TransformationPage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header theme="dark" />
      <main>
        <TransformationHeroSection />
        <TransformationCasesSection />
        <ProcessSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
