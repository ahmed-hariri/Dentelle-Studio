"use client";

import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const STATEMENT_TEXT =
  "We're a team of dentists, hygienists, and care coordinators who believe one thing: you deserve to feel safe in the chair. A modern dental studio where comfort meets precision and craft confident smiles.";

const STATEMENT_WORDS = STATEMENT_TEXT.split(" ");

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

interface RollingStatValueProps {
  stat: StatItem;
  index: number;
}

/**
 * Italic Instrument Serif odometer counter that rolls digits vertically into place
 * when scrolled into view while keeping horizontal swashes unclipped via overflow-y-clip.
 */
function RollingStatValue({ stat, index }: RollingStatValueProps) {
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

          if (prefersReducedMotion) {
            return (
              <span
                key={reelIdx}
                className="inline-flex h-[1.15em] items-center justify-center"
              >
                {digits[digits.length - 1]}
              </span>
            );
          }

          const targetDigit = digits[digits.length - 1];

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
 * Dentelle Section 2 ("About Us"):
 * Centered starburst eyebrow, split normal/italic Instrument Serif heading,
 * word-by-word blur-reveal editorial statement, and 1:1 square Hairline-divided
 * rolling stats counters.
 */
export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const statementRef = useRef<HTMLParagraphElement>(null);
  const isStatementInView = useInView(statementRef, {
    once: true,
    amount: 0.35,
  });

  return (
    <section
      aria-labelledby="about-us-heading"
      className="relative flex w-full flex-col items-center justify-center overflow-x-clip bg-[#fcfdf6] py-[60px] md:pt-[80px] md:pb-0 xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[30px] px-[16px] md:max-w-[990px] md:gap-[40px] md:px-[30px] xl:max-w-[1440px] xl:gap-[128px] xl:px-[32px]">
        {/* Title Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full max-w-[546px] flex-col items-center justify-center gap-[20px]"
        >
          {/* Starburst Eyebrow */}
          <div className="flex items-center justify-center gap-[4px]">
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
          </div>

          {/* Heading: Comfort, Trust & Results */}
          <h2
            id="about-us-heading"
            className="flex flex-wrap items-center justify-center text-center font-serif text-[36px] leading-none font-normal tracking-normal capitalize text-black md:text-[42px] xl:text-[64px]"
          >
            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, filter: "blur(10px)" }
              }
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: SECTION_EASE }}
              className="whitespace-pre"
            >
              {"Comfort, Trust & "}
            </motion.span>
            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, filter: "blur(10px)" }
              }
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, delay: 0.1, ease: SECTION_EASE }}
              className="italic"
            >
              Results
            </motion.span>
          </h2>
        </motion.div>

        {/* Editorial Statement Paragraph */}
        <motion.p
          ref={statementRef}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="w-full max-w-[788px] text-center font-serif text-[28px] leading-[1.1] font-normal tracking-[-0.03em] text-black md:text-[36px] md:text-[#151814] xl:text-[40px]"
        >
          <span className="sr-only">{STATEMENT_TEXT}</span>
          <span aria-hidden="true">
            {STATEMENT_WORDS.map((word, idx) => (
              <Fragment key={idx}>
                {prefersReducedMotion ? (
                  <span>{word}</span>
                ) : (
                  <motion.span
                    initial={{ opacity: 0, filter: "blur(8px)" }}
                    animate={
                      isStatementInView
                        ? { opacity: 1, filter: "blur(0px)" }
                        : { opacity: 0, filter: "blur(8px)" }
                    }
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.018,
                      ease: SECTION_EASE,
                    }}
                    className="inline-block will-change-[opacity,filter]"
                  >
                    {word}
                  </motion.span>
                )}
                {idx < STATEMENT_WORDS.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </span>
        </motion.p>

        {/* 3-Column Square Stats Row */}
        <div className="flex w-full flex-col items-center justify-center md:flex-row">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                delay: index * 0.1,
                ease: SECTION_EASE,
              }}
              className={cn(
                "aspect-[2.4697] w-full border-b border-[#151814]/16 md:aspect-square md:flex-1 md:border-b-0",
                index < STATS.length - 1 && "md:border-r md:border-[#151814]/16",
              )}
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-[18px] p-[16px] xl:gap-[28px] xl:p-[24px]">
                <RollingStatValue stat={stat} index={index} />
                <p className="text-center font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black xl:text-[20px]">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
