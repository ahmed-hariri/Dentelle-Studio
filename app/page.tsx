import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AboutSection } from "@/components/sections/about-section";
import { DentalSolutionSection } from "@/components/sections/dental-solution-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InsuranceFinancingSection } from "@/components/sections/insurance-financing-section";
import { JournalSection } from "@/components/sections/journal-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ReachUsSection } from "@/components/sections/reach-us-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TeamSection } from "@/components/sections/team-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TransformationsSection } from "@/components/sections/transformations-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";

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
        <ProcessSection />
        <TeamSection />
        <PricingSection />
        <TestimonialsSection />
        <InsuranceFinancingSection />
        <FaqSection />
        <JournalSection />
        <ReachUsSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
