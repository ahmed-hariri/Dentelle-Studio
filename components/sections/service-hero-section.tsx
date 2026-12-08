"use client";

import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Dentelle Service Page Hero (`/service`):
 * Centered editorial header pairing the "Service" eyebrow, oversized
 * "Core Service" display heading, and studio care subtitle above the
 * 5-service showcase deck.
 */
export function ServiceHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="service-hero-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-[136px] pb-[60px] md:pt-[160px] md:pb-[80px] xl:pt-[192px] xl:pb-[104px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[24px] px-[16px] text-center md:max-w-[990px] md:gap-[32px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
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
              Service
            </span>
          </motion.div>

          <motion.h1
            id="service-hero-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
            className="flex w-full flex-wrap items-center justify-center gap-x-[12px] text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-black md:gap-x-[16px] md:text-[90px] xl:gap-x-[20px] xl:text-[140px]"
          >
            <span>Core</span>
            <span className="italic">Service</span>
          </motion.h1>
        </div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: SECTION_EASE }}
          className="w-full max-w-[680px] text-center font-sans text-[18px] leading-[1.4] font-normal text-[#151814]/72 xl:text-[20px]"
        >
          From prevention to transformation — every treatment designed around
          your comfort, your goals, and your long-term health.
        </motion.p>
      </div>
    </section>
  );
}
