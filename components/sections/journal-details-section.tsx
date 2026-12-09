"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { JournalArticle } from "@/lib/journal-data";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

interface JournalDetailsSectionProps {
  article: JournalArticle;
  similarArticles: readonly JournalArticle[];
}

/**
 * Dentelle Blog Details Page (`/journal/[slug]`):
 * 1. Banner Section — centered Instrument Serif title, date/read-time meta bar,
 *    and full-width rounded-40px editorial cover image.
 * 2. Details Section — warm cream (#f3f0e9) Author Card with quote + dentist avatar,
 *    followed by the 680px single-column editorial body.
 * 3. Similar Insights Section — "More Insights" eyebrow, "Similar Insights" display
 *    heading, rolling pill CTA, 3-column desktop grid, and interactive mobile carousel.
 */
export function JournalDetailsSection({
  article,
  similarArticles,
}: JournalDetailsSectionProps) {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeMobileArticle =
    similarArticles[mobileIndex] ?? similarArticles[0];

  function handleMobilePrev() {
    setMobileIndex((prev) =>
      prev === 0 ? similarArticles.length - 1 : prev - 1,
    );
  }

  function handleMobileNext() {
    setMobileIndex((prev) =>
      prev === similarArticles.length - 1 ? 0 : prev + 1,
    );
  }

  return (
    <>
      {/* 1. Banner Section */}
      <section
        aria-labelledby="article-title"
        className="relative flex w-full flex-col items-center justify-center bg-[#fcfdf6] pt-[148px] pb-[60px] md:pt-[192px] md:pb-[80px] xl:pb-[120px]"
      >
        <div className="flex w-full max-w-[620px] flex-col items-center justify-start gap-[48px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
          {/* Title & Meta Block */}
          <div className="flex w-full max-w-[917px] flex-col items-center justify-start gap-[24px] md:gap-[31px]">
            <motion.h1
              id="article-title"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: SECTION_EASE }}
              className="w-full max-w-[912px] text-center font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
            >
              {article.title}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: SECTION_EASE }}
              className="flex w-full max-w-[400px] items-center justify-between font-sans text-[16px] leading-[28px] font-medium text-[#151814]/64 md:text-[20px]"
            >
              <time dateTime={article.dateIso}>{article.date}</time>
              <span>{article.readTime}</span>
            </motion.div>
          </div>

          {/* Full-Width Rounded Editorial Banner Image */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: SECTION_EASE }}
            className="w-full overflow-clip"
          >
            <div className="relative aspect-[0.781659] w-full overflow-hidden rounded-[28px] bg-[#ebe5d9] md:aspect-auto md:h-[540px] md:rounded-[40px] xl:h-[700px]">
              <Image
                src={article.bannerImage}
                alt={article.title}
                fill
                priority
                sizes="(min-width: 1200px) calc(min(100vw, 1440px) - 64px), (min-width: 810px) calc(min(100vw, 990px) - 60px), calc(min(100vw, 620px) - 32px)"
                className="object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Details Section (Author Card + Editorial Body) */}
      <section className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pb-[60px] md:pt-[80px] md:pb-0 xl:py-[120px]">
        <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[60px] px-[16px] md:max-w-[990px] md:px-[30px] xl:max-w-[1440px] xl:gap-[120px] xl:px-[32px]">
          {/* Author Quote Card */}
          <motion.aside
            aria-label="Author note"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: SECTION_EASE }}
            className="flex w-full max-w-[680px] flex-col items-start justify-start gap-[24px] rounded-[20px] bg-[#f3f0e9] p-[20px] md:p-[24px]"
          >
            <p className="w-full text-left font-serif text-[24px] leading-[1.125] font-normal text-black md:text-[26px] xl:text-[32px]">
              {article.quote}
            </p>

            <div className="flex items-center justify-start gap-[16px]">
              <div className="relative h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full bg-[#e3dfd4]">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  fill
                  sizes="44px"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex flex-col items-start justify-start">
                <span className="font-sans text-[14px] leading-[1.5] font-medium capitalize text-black xl:text-[16px]">
                  {article.author.name}
                </span>
                <span className="font-sans text-[14px] leading-[1.14286] font-normal text-[#151814]/64">
                  {article.author.role}
                </span>
              </div>
            </div>
          </motion.aside>

          {/* Editorial Article Body */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-full max-w-[680px] flex-col items-start justify-start"
          >
            {article.content.map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={`h2-${index}`}
                    className={cn(
                      "w-full text-left font-serif text-[30px] leading-[1.1] font-normal tracking-[-0.03em] capitalize text-black md:text-[26px] xl:text-[40px]",
                      index === 0 ? "mt-0 mb-[20px]" : "mt-[40px] mb-[20px]",
                    )}
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "h3") {
                return (
                  <h3
                    key={`h3-${index}`}
                    className={cn(
                      "w-full text-left font-serif text-[24px] leading-[1.25] font-normal tracking-[-0.03em] capitalize text-black md:text-[26px] xl:text-[32px]",
                      index === 0 ? "mt-0 mb-[16px]" : "mt-[36px] mb-[16px]",
                    )}
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === "label") {
                return (
                  <p
                    key={`label-${index}`}
                    className="mt-[12px] mb-[6px] w-full text-left font-sans text-[16px] leading-[1.5625] font-bold text-[#151814] first:mt-0"
                  >
                    {block.text}
                  </p>
                );
              }

              if (block.type === "list") {
                return (
                  <ul
                    key={`list-${index}`}
                    className="mt-[8px] mb-[20px] flex w-full list-disc flex-col gap-[10px] pl-[22px] text-left font-sans text-[16px] leading-[1.5625] font-normal text-[#151814] last:mb-0"
                  >
                    {block.items.map((item, itemIdx) => (
                      <li key={`li-${index}-${itemIdx}`}>
                        {item.boldPrefix ? (
                          <>
                            <strong className="font-bold text-black">
                              {item.boldPrefix}
                            </strong>{" "}
                            {item.text}
                          </>
                        ) : (
                          item.text
                        )}
                      </li>
                    ))}
                  </ul>
                );
              }

              return (
                <p
                  key={`p-${index}`}
                  className="mb-[20px] w-full text-left font-sans text-[16px] leading-[1.5625] font-normal text-[#151814] last:mb-0"
                >
                  {block.boldPrefix ? (
                    <>
                      <strong className="font-bold text-black">
                        {block.boldPrefix}
                      </strong>{" "}
                      {block.text}
                    </>
                  ) : (
                    block.text
                  )}
                </p>
              );
            })}
          </motion.article>
        </div>
      </section>

      {/* 3. Similar Insights Section */}
      {similarArticles.length > 0 && (
        <section
          aria-labelledby="similar-insights-heading"
          className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-[60px] pb-[120px] md:py-[80px] xl:py-[120px]"
        >
          <div className="flex w-full max-w-[620px] flex-col items-start justify-center gap-[48px] px-[16px] md:max-w-[990px] md:items-center md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
            {/* Header Row */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: SECTION_EASE }}
              className="flex w-full flex-col items-start justify-between gap-[20px] md:flex-row md:items-end"
            >
              {/* Left: Eyebrow + Split Normal/Italic Heading */}
              <div className="flex w-full flex-col items-start justify-start gap-[20px] md:w-[58%]">
                <div className="flex items-center justify-start gap-[4px]">
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="h-[14px] w-[14px] shrink-0 text-black"
                  >
                    <path
                      fill="currentColor"
                      d="M14 6.458H8.308l4.022-4.022-.766-.766-4.022 4.022V0H6.458v5.692L2.436 1.67l-.766.766 4.022 4.022H0v1.084h5.692L1.67 11.564l.766.766 4.022-4.022V14h1.084V8.308l4.022 4.022.766-.766-4.022-4.022H14z"
                    />
                  </svg>
                  <span className="font-sans text-[14px] leading-[1.143] font-normal text-black">
                    More Insights
                  </span>
                </div>

                <h2
                  id="similar-insights-heading"
                  className="flex w-full flex-row flex-wrap items-start gap-x-[10px] text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
                >
                  <span>Similar</span>
                  <span className="italic">Insights</span>
                </h2>
              </div>

              {/* Right: Rolling-Text Black Pill CTA */}
              <div className="flex w-full flex-col items-start md:flex-1 md:items-end">
                <Link
                  href="/journal"
                  onMouseEnter={() => setIsCtaHovered(true)}
                  onMouseLeave={() => setIsCtaHovered(false)}
                  className="flex items-center justify-center gap-[8px] overflow-hidden rounded-[830px] bg-black px-[24px] py-[12px] text-[#f5f6f3] no-underline"
                >
                  <span className="block h-[24px] overflow-hidden">
                    <motion.span
                      animate={{ y: isCtaHovered ? -24 : 0 }}
                      transition={ROLL_SPRING}
                      className="flex flex-col items-center will-change-transform"
                    >
                      <span className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-[#f5f6f3] xl:text-[16px]">
                        View All Articles
                      </span>
                      <span
                        aria-hidden="true"
                        className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-[#f5f6f3] xl:text-[16px]"
                      >
                        View All Articles
                      </span>
                    </motion.span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="relative flex h-[8px] w-[8px] shrink-0 items-center justify-center"
                  >
                    <motion.span
                      initial={false}
                      animate={{
                        width: isCtaHovered ? 5 : 8,
                        height: isCtaHovered ? 5 : 8,
                        borderWidth: isCtaHovered ? 2.5 : 1,
                        backgroundColor: isCtaHovered
                          ? "rgba(245, 246, 243, 1)"
                          : "rgba(245, 246, 243, 0)",
                      }}
                      transition={ROLL_SPRING}
                      className="block rounded-full border-solid border-[#f5f6f3]"
                    />
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Mobile (< md): Interactive Carousel */}
            {activeMobileArticle && (
              <div className="flex w-full flex-col gap-[24px] md:hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMobileArticle.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, x: -24 }
                    }
                    transition={{ duration: 0.4, ease: SECTION_EASE }}
                    className="w-full"
                  >
                    <Link
                      href={activeMobileArticle.href}
                      className="group flex w-full flex-col items-start gap-[16px] no-underline"
                    >
                      <div className="relative aspect-[0.8864] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9]">
                        <Image
                          src={activeMobileArticle.image}
                          alt={activeMobileArticle.title}
                          fill
                          sizes="(max-width: 767px) calc(min(100vw, 620px) - 32px), 1px"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="flex w-full flex-col items-start gap-[12px]">
                        <div className="flex w-full items-center justify-between font-sans text-[14px] leading-[1.42857] font-medium tracking-[-0.03em] text-[#151814]/64">
                          <span>{activeMobileArticle.date}</span>
                          <span>{activeMobileArticle.readTime}</span>
                        </div>
                        <h3 className="w-full text-left font-serif text-[24px] leading-[1.125] font-normal text-black transition-opacity duration-200 group-hover:opacity-70">
                          {activeMobileArticle.title}
                        </h3>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>

                {/* Mobile Controls */}
                <div className="flex w-full items-center justify-between pt-[4px]">
                  <div className="flex items-center gap-[8px]">
                    {similarArticles.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMobileIndex(idx)}
                        aria-label={`View article ${idx + 1}: ${item.title}`}
                        aria-current={idx === mobileIndex ? "true" : undefined}
                        className={cn(
                          "h-[4px] cursor-pointer rounded-full transition-all duration-300",
                          idx === mobileIndex
                            ? "w-[28px] bg-black"
                            : "w-[10px] bg-black/20 hover:bg-black/40",
                        )}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-[10px]">
                    <button
                      type="button"
                      onClick={handleMobilePrev}
                      aria-label="Previous article"
                      className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
                    >
                      <ChevronLeft className="h-[18px] w-[18px]" />
                    </button>
                    <button
                      type="button"
                      onClick={handleMobileNext}
                      aria-label="Next article"
                      className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
                    >
                      <ChevronRight className="h-[18px] w-[18px]" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tablet & Desktop (md+): 3-Column Grid */}
            <div className="hidden w-full grid-cols-3 gap-[24px] md:grid xl:gap-[32px]">
              {similarArticles.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: SECTION_EASE,
                  }}
                  className="flex w-full flex-col"
                >
                  <Link
                    href={item.href}
                    className="group flex w-full flex-col items-start gap-[16px] no-underline"
                  >
                    <div className="relative aspect-[0.78405] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1280px) 438px, 31vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex w-full flex-col items-start gap-[16px]">
                      <div className="flex w-full items-center justify-between font-sans text-[14px] leading-[1.42857] font-medium tracking-[-0.03em] text-[#151814]/64">
                        <span>{item.date}</span>
                        <span>{item.readTime}</span>
                      </div>
                      <h3 className="w-full text-left font-serif text-[26px] leading-[1.125] font-normal text-black transition-opacity duration-200 group-hover:opacity-70 xl:text-[32px]">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
