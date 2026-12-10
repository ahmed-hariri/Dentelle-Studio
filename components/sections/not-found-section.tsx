"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

const BG_IMAGE_SRC =
  "https://framerusercontent.com/images/7UjmLfV1csE90LBptz5SGTRN6pw.png?width=2880&height=2416";

const GRAPHIC_404_SRC =
  "https://framerusercontent.com/images/aPGB4ISj1UwBy7K2XhcTI4Ob2A.png?width=2622&height=1344";

/**
 * Dentelle 404 Page Hero Section:
 * Full-bleed blue sky gradient backdrop, starburst "Error" eyebrow,
 * Instrument Serif "Page Not Found" heading, "Back To Home" spring-roll pill CTA
 * with circle-to-point hover dot, and the oversized 404 3D tooth centerpiece.
 */
export function NotFoundSection() {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex w-full flex-row items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#146de8_0%,#2b81ee_48%,#9fc8f9_86%,#fcfdf6_100%)] pt-[152px] pb-[140px] md:pt-[192px] md:pb-[220px] xl:pb-[368px]"
    >
      {/* Background Sky Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src={BG_IMAGE_SRC}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex w-full max-w-[620px] flex-col items-center justify-center gap-[80px] px-[24px] md:max-w-[990px] md:gap-[100px] md:px-[32px] xl:max-w-[1440px] xl:gap-[120px]">
        {/* Header / Copy Block */}
        <div className="flex w-full max-w-[1029px] flex-col items-center justify-start gap-[24px] md:gap-[32px]">
          {/* Eyebrow: Starburst + Error */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: HERO_EASE }}
            className="flex items-center justify-center gap-[4px]"
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="h-[14px] w-[14px] shrink-0 text-white"
            >
              <path
                fill="currentColor"
                d="M14 6.458H8.308l4.022-4.022-.766-.766-4.022 4.022V0H6.458v5.692L2.436 1.67l-.766.766 4.022 4.022H0v1.084h5.692L1.67 11.564l.766.766 4.022-4.022V14h1.084V8.308l4.022 4.022.766-.766-4.022-4.022H14z"
              />
            </svg>
            <span className="font-sans text-[14px] leading-[1.143] font-normal text-white">
              Error
            </span>
          </motion.div>

          {/* Headline: Page Not Found */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 60, filter: "blur(10px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: HERO_EASE }}
            className="flex w-full items-center justify-center"
          >
            <h1
              id="not-found-heading"
              className="flex flex-wrap items-center justify-center gap-x-[10px] text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-white md:text-[90px] xl:text-[140px]"
            >
              <span>Page Not</span>
              <span className="italic">Found</span>
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 50, filter: "blur(8px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.1, ease: HERO_EASE }}
            className="w-full max-w-[631px] text-center font-sans text-[18px] leading-[1.4] font-normal text-[#f5f6f3] xl:text-[20px]"
          >
            The page you&apos;re looking for doesn&apos;t exist anymore — or
            maybe it never did. Either way, your smile is still waiting.
          </motion.p>

          {/* Back To Home Pill CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: HERO_EASE }}
          >
            <Link
              href="/"
              onMouseEnter={() => setIsCtaHovered(true)}
              onMouseLeave={() => setIsCtaHovered(false)}
              onFocus={() => setIsCtaHovered(true)}
              onBlur={() => setIsCtaHovered(false)}
              className="flex items-center justify-center gap-[8px] overflow-hidden rounded-[830px] bg-[#f5f6f3] px-[24px] py-[12px] text-black no-underline transition-colors duration-300 hover:bg-white"
            >
              <span className="block h-[24px] overflow-hidden">
                <motion.span
                  animate={{ y: isCtaHovered ? -24 : 0 }}
                  transition={ROLL_SPRING}
                  className="flex flex-col items-center will-change-transform"
                >
                  <span className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-black xl:text-[16px]">
                    Back To Home
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-black xl:text-[16px]"
                  >
                    Back To Home
                  </span>
                </motion.span>
              </span>

              {/* Circle-to-Point Hover Indicator */}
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
                      ? "rgba(0, 0, 0, 1)"
                      : "rgba(0, 0, 0, 0)",
                  }}
                  transition={ROLL_SPRING}
                  className="block rounded-full border-solid border-black"
                />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* 404 + 3D Molar Tooth Centerpiece */}
        <div className="pointer-events-none relative flex aspect-[2.31696] w-[90%] max-w-[874px] items-center justify-center overflow-visible select-none md:w-[57.41%]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: HERO_EASE }}
            className="absolute -top-[36px] -right-[24px] -bottom-[36px] -left-[24px] will-change-transform md:-top-[50px] md:-right-[42px] md:-bottom-[50px] md:-left-[42px]"
          >
            <Image
              src={GRAPHIC_404_SRC}
              alt="404"
              fill
              priority
              sizes="(min-width: 1200px) calc(min((min(100vw, 1440px) - 64px) * 0.5741, 874px) + 84px), (min-width: 810px) calc(min((min(100vw, 990px) - 64px) * 0.5741, 874px) + 84px), calc(min((min(100vw, 620px) - 48px) * 0.9, 874px) + 48px)"
              className="object-contain object-center"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
