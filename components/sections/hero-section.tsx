"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

/**
 * Full-bleed Dentelle-style hero section with the blue-to-cream gradient,
 * Instrument Serif split display heading, Appointment CTA with concentric dot,
 * and the 3D tooth centerpiece.
 */
export function HeroSection() {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const toothParallaxY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-row items-center justify-center overflow-hidden pt-[192px] pb-[60px] lg:pb-0"
    >
      {/* Exact Dentelle vertical sky-to-cream gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#81b5ff_-37%,#0f5ecc_0%,#3083ec_45.96%,#fbfcf5_100%)]"
      />

      <div className="relative z-10 flex w-full max-w-[620px] flex-col items-center justify-center gap-[60px] px-[16px] md:max-w-[990px] md:gap-[145px] md:px-[32px] xl:max-w-[1440px]">
        {/* Title Block */}
        <div className="flex w-full max-w-[1029px] flex-col items-center justify-start gap-[32px]">
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: HERO_EASE }}
            className="flex w-full flex-col items-center justify-center"
          >
            <h1 className="flex flex-col items-center text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-white md:text-[90px] xl:text-[140px]">
              <span className="flex flex-wrap items-center justify-center gap-[6px] md:gap-[16px]">
                <span>Your</span>
                <span className="italic">Smile</span>
              </span>
              <span className="flex flex-wrap items-center justify-center gap-[6px] md:gap-[16px]">
                <span>Deserves</span>
                <span className="italic">More</span>
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.1, ease: HERO_EASE }}
            className="w-full max-w-[445px] text-center font-sans text-[18px] leading-[1.4] font-normal text-[#f5f6f3] xl:text-[20px]"
          >
            Cosmetic, restorative &amp; family dentistry — same-week
            appointments.
          </motion.p>

          {/* Book An Appointment Pill CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: HERO_EASE }}
          >
            <Link
              href="/contact"
              onMouseEnter={() => setIsCtaHovered(true)}
              onMouseLeave={() => setIsCtaHovered(false)}
              className="flex items-center justify-center gap-[8px] overflow-hidden rounded-[830px] bg-[#f5f6f3] px-[24px] py-[12px] text-black no-underline transition-colors duration-200 hover:bg-white"
            >
              <span className="block h-[24px] overflow-hidden">
                <motion.span
                  animate={{ y: isCtaHovered ? -24 : 0 }}
                  transition={ROLL_SPRING}
                  className="flex flex-col items-center will-change-transform"
                >
                  <span className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-black xl:text-[16px]">
                    Book An Appointment
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-black xl:text-[16px]"
                  >
                    Book An Appointment
                  </span>
                </motion.span>
              </span>

              {/* Concentric Circle Dot */}
              <span
                aria-hidden="true"
                className="relative flex h-[8px] w-[8px] shrink-0 items-center justify-center rounded-full border-[0.8px] border-black"
              >
                <motion.span
                  animate={{ width: isCtaHovered ? 5 : 8, height: isCtaHovered ? 5 : 8 }}
                  transition={ROLL_SPRING}
                  className="rounded-full border-[0.8px] border-black"
                />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* 3D Tooth Centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: HERO_EASE }}
          className="relative flex h-[260px] w-full items-center justify-center overflow-visible md:h-auto md:aspect-[1.57798]"
        >
          <motion.div
            style={{ y: toothParallaxY }}
            className="absolute -top-[50px] -bottom-[50px] left-0 w-full will-change-transform"
          >
            <Image
              src="https://framerusercontent.com/images/ojBQ3cnhjiZmaY9SplG9a69SfMo.png?width=2880&height=2064"
              alt="3D sculpted dental tooth"
              fill
              priority
              sizes="(min-width: 1200px) calc(min(100vw, 1440px) - 64px), (min-width: 810px) calc(min(100vw, 990px) - 64px), calc(min(100vw, 620px) - 32px)"
              className="object-contain object-center"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
