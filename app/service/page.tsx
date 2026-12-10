import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ReachUsSection } from "@/components/sections/reach-us-section";
import { ServiceHeroSection } from "@/components/sections/service-hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";

export const metadata: Metadata = {
  title: "Services — Dentelle Studio",
  description:
    "From prevention to transformation — every treatment designed around your comfort, your goals, and your long-term health.",
};

export default function ServicePage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header theme="dark" />
      <main>
        <ServiceHeroSection />
        <ServicesSection />
        <ReachUsSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
