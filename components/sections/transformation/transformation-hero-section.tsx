"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const HERO_BEFORE_IMAGE =
  "https://framerusercontent.com/images/JzIqtf66XrLv9z8SxvLgKiZE4F8.png?width=2880&height=1840";

const HERO_AFTER_IMAGE =
  "https://framerusercontent.com/images/YgP83c3a4YWA0zKHHeNemERBCoA.png?width=2880&height=1840";

const TOOTH_HANDLE_SRC =
  "https://framerusercontent.com/images/Xx2egI4lm0v4icZrPS4tXUG7rU.svg?width=87&height=87";

interface StatItem {
  ariaValue: string;
  reels: readonly (readonly (number | string)[])[];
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
  {
    ariaValue: "4.9★",
    reels: [
      [0, 1, 2, 3, 4],
      ["."],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    ],
    suffix: "★",
    label: "Patient Rating",
  },
] as const;

function RollingStatValue({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <span
      ref={ref}
      className="inline-flex items-center justify-center font-serif text-[52px] leading-[0.857] font-normal italic tracking-[-0.03em] text-black tabular-nums select-none md:text-[64px] xl:text-[96px]"
    >
      <span className="sr-only">{stat.ariaValue}</span>
      <span
        aria-hidden="true"
        className="-my-[0.146em] inline-flex items-center"
      >
        {stat.reels.map((digits, reelIdx) => {
          const targetDigit = digits[digits.length - 1];

          if (prefersReducedMotion || digits.length === 1) {
            return (
              <span
                key={reelIdx}
                className="inline-flex h-[1.15em] items-center justify-center"
              >
                {targetDigit}
              </span>
            );
          }

          const targetPercent = -(((digits.length - 1) / digits.length) * 100);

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
 * Full-viewport Hero Before/After interactive comparison slider (`u58p9y`)
 * with Dentelle's custom tooth drag handle and top-corner Before/After labels.
 */
function HeroBeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  function updateFromClientX(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((prev) => Math.min(100, prev + 5));
    }
  }

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Hero smile before and after comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative h-[54vh] min-h-[360px] w-full max-w-[1440px] cursor-ew-resize touch-none overflow-hidden bg-[#e4e6f1] select-none focus-visible:ring-2 focus-visible:ring-black focus-visible:outline-none md:h-[75vh] xl:h-screen"
    >
      {/* After Image (Right / Base) */}
      <Image
        src={HERO_AFTER_IMAGE}
        alt="Smile transformation after treatment"
        fill
        priority
        draggable={false}
        sizes="(min-width: 1440px) 1440px, 100vw"
        className="pointer-events-none object-cover object-center"
      />

      {/* Before Image (Left / Clipped) */}
      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={HERO_BEFORE_IMAGE}
          alt="Smile transformation before treatment"
          fill
          priority
          draggable={false}
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Top Labels */}
      <span className="pointer-events-none absolute top-[24px] left-[24px] rounded-full bg-black/45 px-[14px] py-[6px] font-sans text-[13px] font-medium text-[#f5f6f3] backdrop-blur-[10px]">
        Before
      </span>
      <span className="pointer-events-none absolute top-[24px] right-[24px] rounded-full bg-black/45 px-[14px] py-[6px] font-sans text-[13px] font-medium text-[#f5f6f3] backdrop-blur-[10px]">
        After
      </span>

      {/* Divider Line + Custom Dentelle Tooth Handle */}
      <div
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
      >
        <div className="h-full w-[2px] bg-white/90 shadow-[0_0_16px_rgba(0,0,0,0.3)]" />
        <div className="absolute top-1/2 left-1/2 flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <Image
            src={TOOTH_HANDLE_SRC}
            alt=""
            aria-hidden="true"
            width={64}
            height={64}
            draggable={false}
            className="h-[64px] w-[64px] drop-shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Dentelle Transformation Page Hero + About Us Counter section (`/transformation`):
 * 1:1 layout matching Dentelle — centered oversized "Real Smiles" hero header,
 * full-viewport interactive Before/After hero slider, followed by the centered
 * "About Us" editorial statement and 4 square hairline-divided rolling counters.
 */
export function TransformationHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Hero + Full-Viewport Before/After Showcase */}
      <section
        aria-labelledby="transformation-hero-heading"
        className="relative flex w-full flex-col items-center justify-start gap-[60px] overflow-x-clip bg-white pt-[136px] md:gap-[120px] md:pt-[160px] xl:gap-[192px] xl:pt-[192px]"
      >
        {/* Centered Title Block */}
        <div className="flex w-full max-w-[620px] flex-col items-center justify-start gap-[24px] px-[16px] text-center md:max-w-[990px] md:gap-[34px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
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
                Transformation
              </span>
            </motion.div>

            <motion.h1
              id="transformation-hero-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
              className="flex w-full flex-wrap items-center justify-center gap-x-[10px] text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-black md:text-[90px] xl:text-[140px]"
            >
              <span>Real</span>
              <span className="italic">Smiles</span>
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: SECTION_EASE }}
            className="w-full max-w-[555px] text-center font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]"
          >
            No filters. No retouching. Just honest results from real patients
            who trusted us with their smile.
          </motion.p>
        </div>

        {/* Full-Width 100vh Before/After Slider */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.16, ease: SECTION_EASE }}
          className="flex w-full justify-center"
        >
          <HeroBeforeAfterSlider />
        </motion.div>
      </section>

      {/* About Us Centered Statement + 4 Square Hairline-Divided Counters */}
      <section className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-white pt-[30px] pb-0 md:py-[80px] xl:py-[120px]">
        <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[30px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
          {/* Centered Title Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-full flex-col items-center justify-start gap-[10px] text-center"
          >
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

            <h2 className="w-full max-w-[1010px] text-center font-serif text-[32px] leading-[1.1] font-normal text-black md:text-[42px] xl:text-[64px]">
              We&apos;re a team of dentists, hygienists, and care coordinators
              who believe one thing: you deserve to feel safe in the chair.
            </h2>
          </motion.div>

          {/* 4 Hairline-Divided Counter Cells */}
          <div className="flex w-full flex-col items-center md:flex-row">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="flex aspect-[2.31] w-full flex-col items-center justify-center gap-[18px] border-b border-[#151814]/16 p-[16px] text-center last:border-b-0 md:aspect-square md:flex-1 md:gap-[28px] md:border-r md:border-b-0 md:p-[24px] md:last:border-r-0"
              >
                <RollingStatValue stat={stat} index={idx} />
                <p className="font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black xl:text-[20px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
