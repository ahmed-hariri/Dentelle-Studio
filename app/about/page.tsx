import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AboutHeroSection } from "@/components/sections/about/about-hero-section";
import { ComparisonSection } from "@/components/sections/about/comparison-section";
import { PhilosophySection } from "@/components/sections/about/philosophy-section";
import { StoryStandardsSection } from "@/components/sections/about/story-standards-section";
import { TechnologySection } from "@/components/sections/about/technology-section";
import { ReachUsSection } from "@/components/sections/reach-us-section";
import { TeamSection } from "@/components/sections/team-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";

export const metadata: Metadata = {
  title: "About — Dentelle Studio",
  description:
    "We built the dental practice we couldn't find — one where you're heard first, treated gently, and never rushed.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header theme="dark" />
      <main>
        <AboutHeroSection />
        <PhilosophySection />
        <StoryStandardsSection />
        <TeamSection />
        <TechnologySection />
        <ComparisonSection />
        <ReachUsSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
