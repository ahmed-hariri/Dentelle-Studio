"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

interface JournalArticle {
  id: string;
  title: string;
  date: string;
  readTime: string;
  href: string;
  image: string;
}

const JOURNAL_ARTICLES: readonly JournalArticle[] = [
  {
    id: "quiet-warning",
    title: "The Quiet Warning: What Your Teeth Say About Health",
    date: "June 11, 2026",
    readTime: "5 Min",
    href: "/journal/the-quiet-warning-what-your-teeth-say-about-health",
    image:
      "https://framerusercontent.com/images/pN68wDMGeuTXmQYhhKSM7Ldh4IM.png?width=1312&height=1674",
  },
  {
    id: "beyond-the-brush",
    title: "Beyond the Brush: Habits That Secretly Damage Your Smile",
    date: "June 11, 2026",
    readTime: "5 Min",
    href: "/journal/beyond-the-brush-habits-that-secretly-damage-your-smile",
    image:
      "https://framerusercontent.com/images/3HGzpQpu3GZYigIefku0Tbax8.jpeg?width=2528&height=1686",
  },
  {
    id: "hidden-cost-sugar",
    title: "The Hidden Cost: How Sugar Quietly Destroys Your Enamel",
    date: "June 11, 2026",
    readTime: "5 Min",
    href: "/journal/the-hidden-cost-how-sugar-quietly-destroys-your-enamel",
    image:
      "https://framerusercontent.com/images/HydoWHu5mo7JaTxEdMD3HyOXl0s.jpg?width=2528&height=1686",
  },
  {
    id: "beneath-the-surface",
    title: "Beneath the Surface: Why Bleeding Gums Deserve Your Attention",
    date: "June 11, 2026",
    readTime: "5 Min",
    href: "/journal/beneath-the-surface-why-bleeding-gums-deserve-your-attention",
    image:
      "https://framerusercontent.com/images/4Yu11J5h42NYnGFVkNSM4R5vpWY.jpeg?width=2726&height=1536",
  },
] as const;

const DESKTOP_ARTICLES = JOURNAL_ARTICLES.slice(0, 3);

/**
 * Dentelle Section 12 ("JOURNAL"):
 * Editorial articles showcase featuring a split-aligned header with rolling
 * pill CTA, a 3-column portrait grid on tablet/desktop, and an interactive
 * 4-article carousel on mobile.
 */
export function JournalSection() {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  function handleMobilePrev() {
    setMobileIndex((prev) =>
      prev === 0 ? JOURNAL_ARTICLES.length - 1 : prev - 1,
    );
  }

  function handleMobileNext() {
    setMobileIndex((prev) =>
      prev === JOURNAL_ARTICLES.length - 1 ? 0 : prev + 1,
    );
  }

  const activeMobileArticle = JOURNAL_ARTICLES[mobileIndex];

  return (
    <section
      aria-labelledby="journal-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-[60px] pb-[120px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[36px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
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
                JOURNAL
              </span>
            </div>

            <h2
              id="journal-heading"
              className="flex w-full flex-col items-start text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
            >
              <span>Insights &amp;</span>
              <span className="italic">Updates</span>
            </h2>
          </div>

          {/* Right: Subtitle + Rolling-Text Black Pill CTA */}
          <div className="flex w-full flex-col items-start gap-[20px] md:flex-1 md:items-end">
            <p className="w-full max-w-[425px] text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black md:text-right xl:text-[20px]">
              We care about your smile. Expert advice, practical tips, and the
              science behind your smile.
            </p>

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

        {/* Mobile (< md): Interactive 4-Article Carousel */}
        <div className="flex w-full flex-col gap-[24px] md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMobileArticle.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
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
                  <h3 className="w-full text-left font-serif text-[26px] leading-[1.125] font-normal text-black transition-opacity duration-200 group-hover:opacity-70">
                    {activeMobileArticle.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Controls */}
          <div className="flex w-full items-center justify-between pt-[4px]">
            <div className="flex items-center gap-[8px]">
              {JOURNAL_ARTICLES.map((article, idx) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setMobileIndex(idx)}
                  aria-label={`View article ${idx + 1}: ${article.title}`}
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

        {/* Tablet & Desktop (md+): 3-Column Editorial Article Grid */}
        <div className="hidden w-full grid-cols-3 gap-[24px] md:grid xl:gap-[32px]">
          {DESKTOP_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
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
                href={article.href}
                className="group flex w-full flex-col items-start gap-[16px] no-underline"
              >
                <div className="relative aspect-[0.78405] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1280px) 438px, 31vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex w-full flex-col items-start gap-[16px]">
                  <div className="flex w-full items-center justify-between font-sans text-[14px] leading-[1.42857] font-medium tracking-[-0.03em] text-[#151814]/64">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="w-full text-left font-serif text-[26px] leading-[1.125] font-normal text-black transition-opacity duration-200 group-hover:opacity-70 xl:text-[32px]">
                    {article.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
