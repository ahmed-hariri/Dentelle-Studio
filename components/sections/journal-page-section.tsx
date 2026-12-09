"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { ALL_JOURNAL_ARTICLES } from "@/lib/journal-data";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Dentelle Journal Page (`/journal`):
 * Centered "Blog" eyebrow, oversized "Insights & Updates" display heading,
 * editorial subtitle, and a responsive 1/2/3-column portrait grid of all
 * 6 dental wellness articles.
 */
export function JournalPageSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="journal-page-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-[136px] pb-[60px] md:pt-[160px] md:pb-[80px] xl:pt-[192px] xl:pb-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-start gap-[60px] px-[16px] md:max-w-[990px] md:gap-[80px] md:px-[30px] xl:max-w-[1440px] xl:gap-[120px] xl:px-[32px]">
        {/* Centered Hero Heading Block */}
        <div className="flex w-full flex-col items-center justify-center gap-[24px] text-center md:gap-[32px]">
          <div className="flex w-full flex-col items-center justify-start gap-[20px] md:gap-[24px]">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: SECTION_EASE }}
              className="flex items-center justify-center gap-[4px]"
            >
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
                Blog
              </span>
            </motion.div>

            <motion.h1
              id="journal-page-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
              className="flex w-full flex-wrap items-center justify-center gap-x-[12px] text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-black md:gap-x-[16px] md:text-[90px] xl:gap-x-[20px] xl:text-[140px]"
            >
              <span>Insights &amp;</span>
              <span className="italic">Updates</span>
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: SECTION_EASE }}
            className="w-full max-w-[680px] text-center font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]"
          >
            We care about your smile. Expert advice, practical tips, and the
            science behind your smile.
          </motion.p>
        </div>

        {/* 6-Article Responsive Editorial Grid */}
        <div className="grid w-full grid-cols-1 gap-x-[32px] gap-y-[48px] md:grid-cols-2 md:gap-y-[64px] xl:grid-cols-3">
          {ALL_JOURNAL_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: prefersReducedMotion ? 0 : (idx % 3) * 0.07,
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
                    sizes="(min-width: 1280px) 438px, (min-width: 768px) 46vw, calc(min(100vw, 620px) - 32px)"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex w-full flex-col items-start gap-[16px]">
                  <div className="flex w-full items-center justify-between font-sans text-[14px] leading-[1.42857] font-medium tracking-[-0.03em] text-[#151814]/64">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="w-full text-left font-serif text-[26px] leading-[1.125] font-normal text-black transition-opacity duration-200 group-hover:opacity-70 xl:text-[32px]">
                    {article.title}
                  </h2>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
