import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JournalPageSection } from "@/components/sections/journal-page-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";

export const metadata: Metadata = {
  title: "Journal — Smile Signature",
  description:
    "We care about your smile. Expert advice, practical tips, and the science behind your smile.",
};

export default function JournalPage() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header theme="dark" />
      <main>
        <JournalPageSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
