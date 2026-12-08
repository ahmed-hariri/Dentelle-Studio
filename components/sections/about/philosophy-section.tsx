"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

interface PhilosophyPillar {
  id: string;
  title: string;
  description: string;
  image: string;
  portraitImage: string;
}

const PHILOSOPHY_PILLARS: readonly PhilosophyPillar[] = [
  {
    id: "gentle",
    title: "Gentle",
    description:
      "Comfort is never an afterthought. It's how we start every visit — warm blankets, calming music, and treating you like family.",
    image:
      "https://framerusercontent.com/images/bTqyKs7YQCFdLu8mcUsmcRnld50.jpg?width=2528&height=1686",
    portraitImage:
      "https://framerusercontent.com/images/STcCafbpV4V4PJMvblKG3eA1ls.png?width=1752&height=2232",
  },
  {
    id: "honest",
    title: "Honest",
    description:
      "Plain language. Transparent pricing. Advice you can trust. We tell you what you need — and what you don't.",
    image:
      "https://framerusercontent.com/images/nvjaS7Ql9VAeeLebDclhBwCxQ.jpeg?width=2528&height=1686",
    portraitImage:
      "https://framerusercontent.com/images/VIql5gcOki1JfsHvtPnwIigxRA.png?width=1312&height=1674",
  },
  {
    id: "precise",
    title: "Precise",
    description:
      "Advanced technology. Meticulous technique. Results that last. Because precision is a form of respect.",
    image:
      "https://framerusercontent.com/images/TNCn0CQLPmv9lK2n2sTZSEvxu4s.jpg?width=2528&height=1686",
    portraitImage:
      "https://framerusercontent.com/images/lNcmj1ES1z0Uy5BDlYZLFQiiOEI.png?width=1312&height=1674",
  },
] as const;

/**
 * Dentelle About Page "What We Believe" / "Our Philosophy" section:
 * Showcases the 3 studio pillars (Gentle, Honest, Precise) as portrait
 * editorial cards in a 3-column desktop/tablet grid and interactive mobile carousel.
 */
export function PhilosophySection() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeMobilePillar = PHILOSOPHY_PILLARS[mobileIndex];

  function handlePrev() {
    setMobileIndex((prev) =>
      prev === 0 ? PHILOSOPHY_PILLARS.length - 1 : prev - 1,
    );
  }

  function handleNext() {
    setMobileIndex((prev) =>
      prev === PHILOSOPHY_PILLARS.length - 1 ? 0 : prev + 1,
    );
  }

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-start gap-[40px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Header Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-between gap-[20px] md:flex-row md:items-end"
        >
          <div className="flex w-full flex-col items-start gap-[20px] md:w-[55%]">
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
                What We Believe
              </span>
            </div>

            <h2
              id="philosophy-heading"
              className="flex w-full flex-wrap items-start gap-x-[10px] text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
            >
              <span>Our</span>
              <span className="italic">Philosophy</span>
            </h2>
          </div>

          <p className="w-full max-w-[425px] text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black md:text-right xl:text-[20px]">
            Comfort. Trust. Results. These aren&apos;t just words on our wall —
            they&apos;re how we practice.
          </p>
        </motion.div>

        {/* Mobile (< md): Interactive Carousel */}
        <div className="flex w-full flex-col gap-[24px] md:hidden">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeMobilePillar.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: SECTION_EASE }}
              className="flex w-full flex-col gap-[20px] rounded-[24px] bg-[#f1ebdf] p-[20px]"
            >
              <div className="relative aspect-[0.82] w-full overflow-hidden rounded-[16px] bg-[#ebe5d9]">
                <Image
                  src={activeMobilePillar.portraitImage}
                  alt={activeMobilePillar.title}
                  fill
                  sizes="(max-width: 767px) calc(min(100vw, 620px) - 72px), 1px"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex flex-col items-start gap-[10px]">
                <h3 className="font-serif text-[32px] leading-[1.1] font-normal text-black">
                  {activeMobilePillar.title}
                </h3>
                <p className="font-sans text-[15px] leading-[1.5] font-normal text-[#151814]/72">
                  {activeMobilePillar.description}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-[8px]">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setMobileIndex(idx)}
                  aria-label={`View philosophy: ${pillar.title}`}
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
                onClick={handlePrev}
                aria-label="Previous philosophy pillar"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next philosophy pillar"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
              >
                <ChevronRight className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Tablet & Desktop (md+): 3-Column Editorial Grid */}
        <div className="hidden w-full grid-cols-3 gap-[24px] md:grid xl:gap-[32px]">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: SECTION_EASE,
              }}
              className="group flex flex-col justify-between gap-[24px] rounded-[24px] bg-[#f1ebdf] p-[20px] xl:p-[24px]"
            >
              <div className="relative aspect-[0.79] w-full overflow-hidden rounded-[16px] bg-[#ebe5d9]">
                <Image
                  src={pillar.portraitImage}
                  alt={pillar.title}
                  fill
                  sizes="(min-width: 1280px) 400px, 30vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col items-start gap-[10px]">
                <h3 className="font-serif text-[28px] leading-[1.1] font-normal text-black xl:text-[36px]">
                  {pillar.title}
                </h3>
                <p className="font-sans text-[15px] leading-[1.5] font-normal text-[#151814]/72 xl:text-[16px]">
                  {pillar.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
