"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

interface ServiceItem {
  id: string;
  number: string;
  titlePrimary: string;
  titleItalic: string;
  description: string;
  image: string;
}

const SERVICES: readonly ServiceItem[] = [
  {
    id: "cosmetic-artistry",
    number: "01",
    titlePrimary: "Cosmetic",
    titleItalic: "Artistry",
    description:
      "Whitening, veneers, and aesthetic enhancements for a radiant smile.",
    image:
      "https://framerusercontent.com/images/yphaOc0mlhHUTiX8fEsSD63wiUc.png?width=1983&height=1323",
  },
  {
    id: "teeth-whitening",
    number: "02",
    titlePrimary: "Teeth",
    titleItalic: "Whitening",
    description:
      "Bespoke treatments that enhance what makes your smile uniquely yours.",
    image:
      "https://framerusercontent.com/images/mtaXZ3Xne3q43SnkBxvcBAeS3ds.jpeg?width=2528&height=1686",
  },
  {
    id: "dental-implants",
    number: "03",
    titlePrimary: "Dental",
    titleItalic: "Implants",
    description:
      "Permanent replacements that look, feel, and function exactly like natural teeth.",
    image:
      "https://framerusercontent.com/images/3DO2ksN3GsPGZLfK6ZfDely01c.png?width=2325&height=1551",
  },
  {
    id: "aligners-braces",
    number: "04",
    titlePrimary: "Aligners &",
    titleItalic: "Braces",
    description:
      "Straighten your teeth discreetly with clear aligners or traditional braces — your choice.",
    image:
      "https://framerusercontent.com/images/6YtV1vzKP1BfaZwnQ6d41Z7H6c.png?width=1854&height=1236",
  },
  {
    id: "oral-surgery",
    number: "05",
    titlePrimary: "Oral",
    titleItalic: "Surgery",
    description:
      "Gentle extractions and advanced surgical care — including complex wisdom tooth removal.",
    image:
      "https://framerusercontent.com/images/exttl8dd4cLA6muftTYiwKHzxp4.png?width=4641&height=3102",
  },
] as const;

const TOTAL_LABEL = "05";

/**
 * Dentelle Section 4 ("Services"):
 * Warm #f1ebdf editorial showcase featuring a sticky scroll-driven 3-column
 * layout on tablet/desktop (index counter, split normal/italic title & copy,
 * and a peeling 5-card portrait image deck) plus an interactive carousel on mobile.
 */
export function ServicesSection() {
  const [desktopIndex, setDesktopIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(
      SERVICES.length - 1,
      Math.max(0, Math.floor(latest * SERVICES.length)),
    );
    setDesktopIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  const activeDesktopService = SERVICES[desktopIndex];
  const activeMobileService = SERVICES[mobileIndex];

  function handleMobilePrev() {
    setMobileIndex((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  }

  function handleMobileNext() {
    setMobileIndex((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  }

  return (
    <section
      aria-labelledby="services-heading"
      className="relative w-full overflow-x-clip bg-[#fcfdf6] md:bg-[#f1ebdf]"
    >
      {/* Mobile Layout (< md): Header + Horizontal Slide Showcase */}
      <div className="mx-auto flex w-full max-w-[620px] flex-col items-start gap-[40px] px-[16px] pt-[60px] pb-[120px] md:hidden">
        {/* Title Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start gap-[20px]"
        >
          <div className="flex items-center gap-[4px]">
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
              Services
            </span>
          </div>

          <h2 className="w-full text-left font-serif text-[28px] leading-[1.1] font-normal tracking-[-0.03em] capitalize text-[#151814]">
            From prevention to transformation, every treatment is designed
            around your long-term oral health.
          </h2>
        </motion.div>

        {/* Mobile Carousel Card */}
        <div className="flex w-full flex-col gap-[30px]">
          <div className="relative aspect-[1.08033] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobileService.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, x: 24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: SECTION_EASE }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeMobileService.image}
                  alt={`${activeMobileService.titlePrimary} ${activeMobileService.titleItalic}`}
                  fill
                  sizes="(max-width: 767px) calc(min(100vw, 620px) - 32px), 1px"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMobileService.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: SECTION_EASE }}
              className="flex w-full flex-col items-start gap-[16px]"
            >
              <h3 className="flex flex-col items-start gap-[8px] font-serif text-[56px] leading-[0.804] font-normal capitalize text-black">
                <span>{activeMobileService.titlePrimary}</span>
                <span className="italic">
                  {activeMobileService.titleItalic}
                </span>
              </h3>
              <p className="max-w-[398px] text-left font-sans text-[18px] leading-[1.4] font-normal text-black">
                {activeMobileService.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Counter & Controls */}
          <div className="flex w-full items-center justify-between pt-[4px]">
            <div className="flex items-baseline gap-[4px] font-serif text-[42px] leading-none font-normal tracking-[-0.03em] tabular-nums">
              <span className="text-[#151814]/64">
                {activeMobileService.number}
              </span>
              <span className="text-black">—</span>
              <span className="text-black">{TOTAL_LABEL}</span>
            </div>

            <div className="flex items-center gap-[10px]">
              <button
                type="button"
                onClick={handleMobilePrev}
                aria-label="Previous service"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={handleMobileNext}
                aria-label="Next service"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
              >
                <ChevronRight className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Desktop Layout (md+): Sticky Scroll-Driven 5-Service Showcase */}
      <div
        ref={trackRef}
        className="relative hidden w-full md:block md:h-[380vh] xl:h-[420vh]"
      >
        <div className="sticky top-0 flex min-h-screen w-full flex-col items-center justify-center py-[64px] xl:py-[80px]">
          <div className="flex w-full max-w-[990px] flex-col items-start justify-center gap-[48px] px-[30px] xl:max-w-[1440px] xl:gap-[64px] xl:px-[32px]">
            {/* Title Block */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: SECTION_EASE }}
              className="flex w-full max-w-[543px] flex-col items-start gap-[20px]"
            >
              <div className="flex items-center gap-[4px]">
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
                  Services
                </span>
              </div>

              <h2
                id="services-heading"
                className="w-full text-left font-serif text-[30px] leading-[1.1] font-normal tracking-[-0.03em] capitalize text-[#151814] xl:text-[40px]"
              >
                From prevention to transformation, every treatment is designed
                around your long-term oral health.
              </h2>
            </motion.div>

            {/* 3-Column Active Service Stage */}
            <div className="flex w-full items-end justify-between gap-[24px]">
              {/* Column 1: Index Counter (01 — 05) */}
              <div className="flex w-[26%] shrink-0 flex-col items-start justify-start self-stretch xl:w-[30%]">
                <div className="flex items-baseline gap-[4px] font-serif text-[60px] leading-none font-normal tracking-[-0.03em] tabular-nums xl:text-[80px]">
                  <span className="relative inline-block overflow-y-clip text-[#151814]/64">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={activeDesktopService.number}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { y: "100%", opacity: 0 }
                        }
                        animate={{ y: "0%", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { y: "-100%", opacity: 0 }
                        }
                        transition={{ duration: 0.4, ease: SECTION_EASE }}
                        className="inline-block"
                      >
                        {activeDesktopService.number}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="text-black">—</span>
                  <span className="text-black">{TOTAL_LABEL}</span>
                </div>

                {/* Subtle vertical progress bar reflecting scroll position */}
                <div
                  aria-hidden="true"
                  className="mt-auto flex items-center gap-[6px] pt-[24px]"
                >
                  {SERVICES.map((svc, idx) => (
                    <span
                      key={svc.id}
                      className={cn(
                        "h-[3px] rounded-full transition-all duration-300",
                        idx === desktopIndex
                          ? "w-[28px] bg-black"
                          : "w-[10px] bg-black/20",
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Column 2: Split Normal/Italic Title & Description */}
              <div className="flex w-[37%] shrink-0 flex-col items-start justify-end gap-[16px] self-stretch xl:w-[35%]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeDesktopService.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 28, filter: "blur(6px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -20, filter: "blur(4px)" }
                    }
                    transition={{ duration: 0.45, ease: SECTION_EASE }}
                    className="flex w-full flex-col items-start gap-[16px]"
                  >
                    <h3 className="flex flex-col items-start gap-[8px] font-serif text-[66px] leading-[0.804] font-normal capitalize text-black xl:text-[112px]">
                      <span>{activeDesktopService.titlePrimary}</span>
                      <span className="italic">
                        {activeDesktopService.titleItalic}
                      </span>
                    </h3>
                    <p className="w-full max-w-[438px] text-left font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]">
                      {activeDesktopService.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Column 3: Peeling Portrait Image Deck */}
              <div className="relative aspect-[0.731293] w-[32%] shrink-0 overflow-hidden rounded-[24px] bg-[#e5dfd2] xl:w-[31%]">
                {SERVICES.map((service, idx) => {
                  const isPeeled = idx < desktopIndex;
                  const isCurrent = idx === desktopIndex;

                  return (
                    <motion.div
                      key={service.id}
                      initial={false}
                      animate={{
                        y: isPeeled ? "-108%" : "0%",
                        scale: isCurrent ? 1 : isPeeled ? 1 : 1.04,
                      }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.65,
                        ease: SECTION_EASE,
                      }}
                      style={{ zIndex: SERVICES.length - idx }}
                      className="absolute inset-0 h-full w-full overflow-hidden rounded-[24px] will-change-transform"
                    >
                      <Image
                        src={service.image}
                        alt={`${service.titlePrimary} ${service.titleItalic}`}
                        fill
                        sizes="(min-width: 1280px) 430px, (min-width: 768px) 32vw, 100vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
