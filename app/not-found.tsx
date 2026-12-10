import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NotFoundSection } from "@/components/sections/not-found-section";

export const metadata: Metadata = {
  title: "Page Not Found — Dentelle Studio",
  description:
    "The page you're looking for doesn't exist anymore — or maybe it never did. Either way, your smile is still waiting.",
};

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header />
      <main>
        <NotFoundSection />
      </main>
      <Footer />
    </div>
  );
}
