import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ContactHeroSection } from "@/components/sections/contact-hero-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";

export const metadata: Metadata = {
  title: "Contact — Smile Signature",
  description:
    "Reserve your appointment online or drop by our studio — whichever works best for you.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header theme="dark" />
      <main>
        <ContactHeroSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
