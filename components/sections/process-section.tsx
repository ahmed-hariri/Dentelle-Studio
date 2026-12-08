"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ARROW_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
};

interface ProcessStep {
  id: string;
  tag: string;
  title: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
}

const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    id: "reserve-your-visit",
    tag: "Reserve Your Visit",
    title: "Book online in under a minute",
    description:
      "No phone tag. No waiting on hold. Choose your service, pick a time, and get instant confirmation — all before you step through our doors.",
    desktopImage:
      "https://framerusercontent.com/images/Wd67ZIke1GMW1Zy1ugl0SYO4yGY.jpg?width=2528&height=1682",
    mobileImage:
      "https://framerusercontent.com/images/Wd67ZIke1GMW1Zy1ugl0SYO4yGY.jpg?width=2528&height=1682",
  },
  {
    id: "settle-into-comfort",
    tag: "Settle Into Comfort",
    title: "Comfort is default, not upgrade",
    description:
      "Relax in a calm, thoughtfully designed studio where gentle care, modern technology, and unhurried attention come standard at every visit.",
    desktopImage:
      "https://framerusercontent.com/images/yJfaV7Bb9ilLtUQjeggk7RSWq8.jpg?width=1264&height=843",
    mobileImage:
      "https://framerusercontent.com/images/IAp6HNNNXVsXbNvPsGm64TMVfbU.png?width=1248&height=1674",
  },
  {
    id: "reveal-your-smile",
    tag: "Reveal Your Smile",
    title: "Results you'll want to show off",
    description:
      "Walk out with a smile you're proud of — and a plan to keep it that way for years to come.",
    desktopImage:
      "https://framerusercontent.com/images/GmZkTYpkbsslIk6E1k41hUL3c.jpg?width=2528&height=1686",
    mobileImage:
      "https://framerusercontent.com/images/4Iho7WW4AynZ33hBhVaMuGkQ.png?width=1248&height=1674",
  },
] as const;

/**
 * Dentelle Section 6 ("Process"):
 * Left-aligned starburst eyebrow and split normal/italic Instrument Serif heading,
 * followed by a sticky scroll-synchronized 3-step index + card stack on
 * tablet/desktop and an interactive swipe/arrow carousel on mobile.
 */
export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const isManualScrollRef = useRef(false);
  const manualScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const elements = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return;

        let bestIndex: number | null = null;
        let bestRatio = 0;

        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.processIndex,
            );
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIndex = idx;
            }
          }
        }

        if (bestIndex !== null) {
          setActiveIndex(bestIndex);
        }
      },
      {
        rootMargin: "-30% 0px -35% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      if (manualScrollTimerRef.current) {
        clearTimeout(manualScrollTimerRef.current);
      }
    };
  }, []);

  function handleDesktopSelect(index: number) {
    setActiveIndex(index);
    const target = cardRefs.current[index];
    if (!target) return;

    isManualScrollRef.current = true;
    if (manualScrollTimerRef.current) {
      clearTimeout(manualScrollTimerRef.current);
    }

    if (lenis && !prefersReducedMotion) {
      const targetRect = target.getBoundingClientRect();
      const offset = -(window.innerHeight - targetRect.height) / 2;
      lenis.scrollTo(target, { offset, duration: 1.1 });
    } else {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }

    manualScrollTimerRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, 850);
  }

  function handleMobilePrev() {
    setMobileIndex((prev) =>
      prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1,
    );
  }

  function handleMobileNext() {
    setMobileIndex((prev) =>
      prev === PROCESS_STEPS.length - 1 ? 0 : prev + 1,
    );
  }

  const activeMobileStep = PROCESS_STEPS[mobileIndex];

  return (
    <section
      aria-labelledby="process-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-0 pb-[120px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[30px] px-[16px] md:max-w-[990px] md:gap-[80px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Left-Aligned Title Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-start gap-[20px]"
        >
          {/* Starburst Eyebrow */}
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
              Process
            </span>
          </div>

          {/* Split Normal + Italic Display Heading */}
          <h2
            id="process-heading"
            className="flex w-full max-w-[752px] flex-col items-start text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
          >
            <span>Three steps. Zero stress.</span>
            <span className="italic">Every visit designed around you.</span>
          </h2>
        </motion.div>

        {/* Mobile Layout (< md): Interactive Carousel */}
        <div className="flex w-full flex-col gap-[24px] md:hidden">
          <div className="relative h-[312px] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobileStep.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, x: 24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, x: -24 }
                }
                transition={{ duration: 0.45, ease: SECTION_EASE }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeMobileStep.mobileImage}
                  alt={activeMobileStep.title}
                  fill
                  sizes="(max-width: 767px) calc(min(100vw, 620px) - 32px), 1px"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMobileStep.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: SECTION_EASE }}
              className="flex w-full flex-col items-start gap-[12px]"
            >
              <p className="font-sans text-[14px] leading-[1.42857] font-medium tracking-[-0.03em] text-black">
                {activeMobileStep.tag}
              </p>
              <h3 className="w-full text-left font-serif text-[28px] leading-[1.1] font-normal tracking-[-0.03em] capitalize text-[#151814]">
                {activeMobileStep.title}
              </h3>
              <p className="w-full text-left font-sans text-[18px] leading-[1.4] font-normal text-[#151814]/64">
                {activeMobileStep.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Controls & Step Indicators */}
          <div className="flex w-full items-center justify-between pt-[8px]">
            <div className="flex items-center gap-[8px]">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === mobileIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setMobileIndex(index)}
                    aria-label={`Go to step ${index + 1}: ${step.tag}`}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "h-[4px] cursor-pointer rounded-full transition-all duration-300",
                      isActive
                        ? "w-[28px] bg-black"
                        : "w-[10px] bg-black/20 hover:bg-black/40",
                    )}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-[10px]">
              <button
                type="button"
                onClick={handleMobilePrev}
                aria-label="Previous step"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={handleMobileNext}
                aria-label="Next step"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#151814]/20 bg-white/70 text-black transition-colors hover:bg-white"
              >
                <ChevronRight className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Layout (md+): Sticky Step Index + Vertical Card Stack */}
        <div className="hidden w-full items-start justify-between gap-[32px] md:flex">
          {/* Left Sticky Step Navigation */}
          <motion.nav
            aria-label="Process steps"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="sticky top-[60px] z-10 flex w-[30%] max-w-[416px] shrink-0 flex-col items-start gap-[20px]"
          >
            {PROCESS_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={step.id}
                  className="flex w-full flex-col items-start gap-[20px]"
                >
                  {/* Hairline Top Divider */}
                  <div
                    aria-hidden="true"
                    className="h-px w-full bg-[#151814]/16"
                  />

                  <button
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => handleDesktopSelect(index)}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-start text-left transition-colors duration-300",
                      isActive
                        ? "text-black"
                        : "text-black/60 hover:text-black/85",
                    )}
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{
                        width: isActive ? 24 : 0,
                        marginRight: isActive ? 10 : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={ARROW_SPRING}
                      className="flex h-[25px] shrink-0 items-center justify-center overflow-hidden"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[24px] w-[24px] shrink-0"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 12h14m-7-7 7 7-7 7"
                        />
                      </svg>
                    </motion.span>
                    <span className="whitespace-nowrap font-serif text-[26px] leading-[1.25] font-normal tracking-[-0.03em] capitalize xl:text-[32px]">
                      {step.tag}
                    </span>
                  </button>
                </div>
              );
            })}
          </motion.nav>

          {/* Right Vertical Stack of 3 Process Cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-[65%] max-w-[896px] flex-col gap-[40px]"
          >
            {PROCESS_STEPS.map((step, index) => (
              <article
                key={step.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-process-index={index}
                className="flex w-full flex-row items-start justify-between gap-[24px]"
              >
                {/* Portrait Image */}
                <div className="relative aspect-[0.74552] w-[46%] shrink-0 overflow-hidden rounded-[24px] bg-[#ebe5d9]">
                  <Image
                    src={step.desktopImage}
                    alt={step.title}
                    fill
                    sizes="(min-width: 1280px) 412px, (min-width: 768px) 30vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Step Text Block */}
                <div className="flex w-[46%] max-w-[416px] flex-col items-start justify-start gap-[24px]">
                  <p className="font-sans text-[14px] leading-[1.42857] font-medium tracking-[-0.03em] text-black">
                    {step.tag}
                  </p>
                  <h3 className="w-full text-left font-serif text-[30px] leading-[1.1] font-normal tracking-[-0.03em] capitalize text-[#151814] xl:text-[40px]">
                    {step.title}
                  </h3>
                  <p className="w-full text-left font-sans text-[18px] leading-[1.4] font-normal text-[#151814]/64 xl:text-[20px]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
