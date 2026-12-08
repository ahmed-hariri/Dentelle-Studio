"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const STUDIO_VIDEO_SRC =
  "https://framerusercontent.com/assets/fzZLrpJqPMa5Sk4FhHZp14ZS1Ok.mp4";

const FOUNDER_AVATAR_SRC =
  "https://framerusercontent.com/images/acuYjYWaGNQeuaQupg7tYAggpk.jpg?width=600&height=400";

interface StatItem {
  ariaValue: string;
  reels: readonly (readonly number[])[];
  suffix: string;
  label: string;
}

const STATS: readonly StatItem[] = [
  {
    ariaValue: "15+",
    reels: [
      [0, 1],
      [0, 1, 2, 3, 4, 5],
    ],
    suffix: "+",
    label: "Years of Experience",
  },
  {
    ariaValue: "10k+",
    reels: [
      [0, 1],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
    ],
    suffix: "k+",
    label: "Smiles Transformed",
  },
  {
    ariaValue: "98%",
    reels: [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [0, 1, 2, 3, 4, 5, 6, 7, 8],
    ],
    suffix: "%",
    label: "Patient Retention",
  },
] as const;

function RollingStatValue({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <span
      ref={ref}
      className="inline-flex items-center justify-center font-serif text-[56px] leading-[0.857] font-normal italic tracking-[-0.03em] text-black tabular-nums select-none md:text-[90px] xl:text-[140px]"
    >
      <span className="sr-only">{stat.ariaValue}</span>
      <span
        aria-hidden="true"
        className="-my-[0.146em] inline-flex items-center"
      >
        {stat.reels.map((digits, reelIdx) => {
          const targetPercent = -(((digits.length - 1) / digits.length) * 100);
          const targetDigit = digits[digits.length - 1];

          if (prefersReducedMotion) {
            return (
              <span
                key={reelIdx}
                className="inline-flex h-[1.15em] items-center justify-center"
              >
                {targetDigit}
              </span>
            );
          }

          return (
            <span
              key={reelIdx}
              className="relative inline-flex h-[1.15em] items-center justify-center overflow-y-clip"
            >
              <span className="invisible inline-flex h-[1.15em] items-center justify-center">
                {targetDigit}
              </span>
              <motion.span
                initial={{ y: "0%" }}
                animate={{ y: isInView ? `${targetPercent}%` : "0%" }}
                transition={{
                  duration: 1.35 + reelIdx * 0.2,
                  delay: index * 0.1,
                  ease: SECTION_EASE,
                }}
                className="absolute inset-x-0 top-0 flex flex-col items-center will-change-transform"
              >
                {digits.map((digit, stepIdx) => (
                  <span
                    key={stepIdx}
                    className="flex h-[1.15em] shrink-0 items-center justify-center whitespace-nowrap"
                  >
                    {digit}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
        <span className="inline-flex h-[1.15em] items-center justify-center">
          {stat.suffix}
        </span>
      </span>
    </span>
  );
}

/**
 * Dentelle About Page Hero & Founder Word section:
 * Centered oversized display heading ("Modern Dental Studio"), rounded studio
 * showcase video, Founder Word editorial quote with Dr. Sarah Mitchell portrait,
 * and rolling odometer studio metrics.
 */
export function AboutHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-[136px] pb-[60px] md:pt-[160px] md:pb-[80px] xl:pt-[192px] xl:pb-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-start gap-[64px] px-[16px] md:max-w-[990px] md:gap-[88px] md:px-[30px] xl:max-w-[1440px] xl:gap-[120px] xl:px-[32px]">
        {/* Centered Hero Header */}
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
                About Us
              </span>
            </motion.div>

            <motion.h1
              id="about-hero-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
              className="flex w-full flex-wrap items-center justify-center gap-x-[12px] text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-black md:gap-x-[16px] md:text-[90px] xl:gap-x-[20px] xl:text-[140px]"
            >
              <span>Modern Dental</span>
              <span className="italic">Studio</span>
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: SECTION_EASE }}
            className="w-full max-w-[680px] text-center font-sans text-[18px] leading-[1.4] font-normal text-[#151814]/72 xl:text-[20px]"
          >
            We built the dental practice we couldn&apos;t find — one where
            you&apos;re heard first, treated gently, and never rushed.
          </motion.p>
        </div>

        {/* Full-Width Rounded Studio Video */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9] md:rounded-[32px]"
        >
          <video
            src={STUDIO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            aria-label="Inside Smile Signature modern dental studio"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Founder Word Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-between gap-[32px] md:flex-row md:items-start md:gap-[40px]"
        >
          {/* Left Eyebrow */}
          <div className="flex shrink-0 items-center justify-start gap-[4px] md:w-[22%] md:pt-[10px]">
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
              Founder Word
            </span>
          </div>

          {/* Right Quote + Founder Bio */}
          <div className="flex w-full flex-col items-start gap-[32px] md:flex-1 md:gap-[40px]">
            <blockquote className="text-left font-serif text-[28px] leading-[1.2] font-normal tracking-[-0.02em] text-black md:text-[36px] xl:text-[48px]">
              Our studio was founded on a simple belief: exceptional dentistry
              isn&apos;t just about fixing teeth — it&apos;s about understanding
              the person behind the smile. Every visit starts with conversation.
              Every treatment plan is built around you. Every detail is designed
              for your comfort.
            </blockquote>

            <div className="flex items-center gap-[16px]">
              <div className="relative h-[56px] w-[56px] shrink-0 overflow-hidden rounded-full bg-[#ebe5d9]">
                <Image
                  src={FOUNDER_AVATAR_SRC}
                  alt="Dr. Sarah Mitchell"
                  fill
                  sizes="56px"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-col items-start gap-[2px]">
                <p className="font-serif text-[22px] leading-[1.15] font-normal text-black">
                  Dr. Sarah Mitchell
                </p>
                <p className="font-sans text-[14px] leading-[1.4] font-normal text-[#151814]/64">
                  Lead Dentist
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Studio Metrics Row */}
        <div className="grid w-full grid-cols-1 gap-[40px] border-t border-[#151814]/12 pt-[48px] md:grid-cols-3 md:gap-[32px] md:pt-[64px]">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center gap-[16px] text-center"
            >
              <RollingStatValue stat={stat} index={idx} />
              <p className="font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-[#151814]/72 xl:text-[20px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
