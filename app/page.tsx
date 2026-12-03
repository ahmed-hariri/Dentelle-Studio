import { Header } from "@/components/layout/header";
import { AboutSection } from "@/components/sections/about-section";
import { DentalSolutionSection } from "@/components/sections/dental-solution-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TransformationsSection } from "@/components/sections/transformations-section";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <DentalSolutionSection />
        <ServicesSection />
        <TransformationsSection />
      </main>
    </div>
  );
}
