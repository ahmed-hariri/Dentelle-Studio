import { t } from "@/lib/i18n";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("app.title")}
        </h1>
        <p className="text-sm text-muted-foreground">{t("app.description")}</p>
      </div>
    </main>
  );
}
