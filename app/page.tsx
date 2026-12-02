import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/sections/hero-section";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
