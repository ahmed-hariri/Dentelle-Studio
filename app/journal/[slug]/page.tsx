import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JournalDetailsSection } from "@/components/sections/journal-details-section";
import { VisitUsSection } from "@/components/sections/visit-us-section";
import {
  ALL_JOURNAL_ARTICLES,
  getJournalArticleBySlug,
  getSimilarJournalArticles,
} from "@/lib/journal-data";

export function generateStaticParams() {
  return ALL_JOURNAL_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found — Smile Signature",
    };
  }

  return {
    title: `${article.title} — Smile Signature`,
    description: article.excerpt,
  };
}

function JournalDetailsFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading article"
      className="flex w-full flex-col items-center bg-[#fcfdf6] pt-[148px] pb-[120px] md:pt-[192px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center gap-[48px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        <div className="flex w-full max-w-[917px] flex-col items-center gap-[24px] md:gap-[31px]">
          <div className="h-[72px] w-full max-w-[760px] animate-pulse rounded-[16px] bg-[#ebe5d9]/70 md:h-[112px]" />
          <div className="flex w-full max-w-[400px] items-center justify-between">
            <div className="h-[24px] w-[110px] animate-pulse rounded-[8px] bg-[#ebe5d9]/70" />
            <div className="h-[24px] w-[60px] animate-pulse rounded-[8px] bg-[#ebe5d9]/70" />
          </div>
        </div>
        <div className="aspect-[0.781659] w-full animate-pulse rounded-[28px] bg-[#ebe5d9]/70 md:aspect-auto md:h-[540px] md:rounded-[40px] xl:h-[700px]" />
      </div>
    </section>
  );
}

async function JournalArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const similarArticles = getSimilarJournalArticles(article.slug, 3);

  return (
    <JournalDetailsSection
      article={article}
      similarArticles={similarArticles}
    />
  );
}

export default function JournalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="relative min-h-screen bg-[#fcfdf6] text-[#151814]">
      <Header theme="dark" />
      <main>
        <Suspense fallback={<JournalDetailsFallback />}>
          <JournalArticleContent params={params} />
        </Suspense>
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}
