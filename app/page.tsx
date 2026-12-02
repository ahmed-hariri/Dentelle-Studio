import { Header } from "@/components/layout/header";
import { t } from "@/lib/i18n";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header />

      {/* Hero backdrop so the light-on-dark floating header bar is immediately visible */}
      <main>
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0f5ecc] px-6 text-center text-[#f5f6f3]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0f5ecc_0%,#3083ec_55%,#fbfcf5_100%)]"
          />
          <div className="relative z-10 max-w-xl space-y-3">
            <h1 className="font-serif text-5xl tracking-tight md:text-6xl">
              {t("app.title")}
            </h1>
            <p className="font-sans text-sm text-[#f5f6f3]/75 md:text-base">
              {t("app.description")}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
