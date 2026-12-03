"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const DOT_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
};

interface DentalSolutionItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

const DENTAL_SOLUTIONS: readonly DentalSolutionItem[] = [
  {
    id: "missing-tooth",
    title: "Missing Tooth",
    description:
      "Dental implants or bridges restore your gap with a natural-looking, permanent replacement — so you can eat, speak, and smile like nothing was ever missing.",
    image:
      "https://framerusercontent.com/images/mIAQ5shvxRBzH3x8WYIvM6goFFU.png?width=1402&height=1122",
  },
  {
    id: "chipped-tooth",
    title: "Chipped Tooth",
    description:
      "Bonding or veneers repair the edge in a single visit — seamless, smooth, and undetectable. You'll forget it ever happened.",
    image:
      "https://framerusercontent.com/images/aJNcU7cWLSwJJQnk6sie1c7MhJ0.png?width=2373&height=2220",
  },
  {
    id: "stained-smile",
    title: "Stained Smile",
    description:
      "Professional whitening lifts years of coffee, tea, and wine stains — up to 8 shades brighter in one comfortable session.",
    image:
      "https://framerusercontent.com/images/yjoMzjAVuUqqm0ne7gQQVOb3Iuk.png?width=2373&height=2220",
  },
  {
    id: "bleeding-gums",
    title: "Bleeding Gums",
    description:
      "A deep cleaning removes bacteria below the gum line, stops the bleeding, and protects your smile from gum disease.",
    image:
      "https://framerusercontent.com/images/8OBOT59n1uWb0cPqoazZrxExxk.png?width=2373&height=2220",
  },
  {
    id: "tooth-pain",
    title: "Tooth Pain",
    description:
      "We find the root cause and treat it fast — whether it's decay, infection, or sensitivity — so you can finally get some relief.",
    image:
      "https://framerusercontent.com/images/KKKC0FoTxFk2yuQXTIyZJpbwQA.png?width=2373&height=2220",
  },
  {
    id: "sensitive-teeth",
    title: "Sensitive Teeth",
    description:
      "We identify what's causing the sensitivity — worn enamel, recession, or decay — and treat it so ice cream stops being scary.",
    image:
      "https://framerusercontent.com/images/KKKC0FoTxFk2yuQXTIyZJpbwQA.png?width=2373&height=2220",
  },
  {
    id: "gum-recession",
    title: "Gum Recession",
    description:
      "Gum grafting or gentle deep cleaning protects exposed roots, reduces sensitivity, and restores a healthy gum line.",
    image:
      "https://framerusercontent.com/images/fw3Qg3xiZBzg5WaBi04IwLQqBqQ.png?width=791&height=740",
  },
] as const;

/**
 * Dentelle Section 3 ("Dental Solution"):
 * Left-aligned starburst eyebrow and serif title, followed by a sticky
 * scroll-synchronized 7-concern showcase on tablet/desktop and an interactive
 * tap-to-switch solution card on mobile.
 */
export function DentalSolutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isManualScrollRef = useRef(false);
  const manualScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const elements = cardRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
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
              (entry.target as HTMLElement).dataset.solutionIndex,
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
        rootMargin: "-35% 0px -35% 0px",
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

  const activeSolution = DENTAL_SOLUTIONS[activeIndex];

  return (
    <section
      aria-labelledby="dental-solution-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:pt-[80px] md:pb-0 xl:pt-[120px] xl:pb-[200px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-start justify-center gap-[30px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:gap-[128px] xl:px-[32px]">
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
              Dental Solution
            </span>
          </div>

          <h2
            id="dental-solution-heading"
            className="w-full text-left font-serif text-[28px] leading-[1.1] font-normal tracking-[-0.03em] capitalize text-[#151814] md:max-w-[302px] md:text-[30px] xl:text-[40px]"
          >
            No matter the concern, we craft your plan.
          </h2>
        </motion.div>

        {/* Mobile Layout (< md): Interactive Tap List + Single Animated Card */}
        <div className="flex w-full flex-col gap-[24px] md:hidden">
          <div
            role="tablist"
            aria-label="Dental concerns"
            className="flex w-full flex-col items-start gap-[18px]"
          >
            {DENTAL_SOLUTIONS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-start gap-[12px] text-left transition-colors duration-300",
                    isActive
                      ? "text-black"
                      : "text-black/60 hover:text-black/85",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dental-solution-dot-mobile"
                      transition={DOT_SPRING}
                      aria-hidden="true"
                      className="h-[8px] w-[8px] shrink-0 rounded-full border-[1.5px] border-black"
                    />
                  )}
                  <span className="font-serif text-[38px] leading-[1.0625] font-normal tracking-[-0.03em] capitalize sm:text-[46px]">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative aspect-[1.08033] w-full overflow-hidden rounded-[28px] bg-[#ebe5d9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSolution.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4, ease: SECTION_EASE }}
                className="relative flex h-full w-full items-end justify-start p-[24px]"
              >
                <Image
                  src={activeSolution.image}
                  alt={activeSolution.title}
                  fill
                  sizes="(max-width: 767px) calc(min(100vw, 620px) - 32px), 1px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[105%] bg-[linear-gradient(180deg,rgba(235,229,217,0)_44.82%,rgb(235,229,217)_79.81%)]"
                />
                <p className="relative z-10 w-full text-left font-serif text-[24px] leading-[1.25] font-normal tracking-[-0.03em] text-black">
                  {activeSolution.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Tablet & Desktop Layout (md+): Sticky Concern List + Scrolling Image Cards */}
        <div className="hidden w-full items-start justify-between gap-[32px] md:flex">
          {/* Left Sticky Concern Index */}
          <nav
            aria-label="Dental concerns"
            className="sticky top-[40px] z-10 flex w-[35%] max-w-[457px] shrink-0 flex-col items-start gap-[24px] xl:gap-[44px]"
          >
            {DENTAL_SOLUTIONS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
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
                      width: isActive ? 23 : 0,
                      marginRight: isActive ? 12 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={DOT_SPRING}
                    className="flex shrink-0 items-center justify-center overflow-hidden"
                  >
                    <span className="h-[8px] w-[8px] shrink-0 rounded-full border-[1.5px] border-black" />
                  </motion.span>
                  <span className="whitespace-nowrap font-serif text-[44px] leading-[1.0625] font-normal tracking-[-0.03em] capitalize lg:text-[52px] xl:text-[64px]">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Vertical Stack of 7 Solution Cards */}
          <div className="flex w-[57%] max-w-[791px] flex-col gap-[21px]">
            {DENTAL_SOLUTIONS.map((item, index) => (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-solution-index={index}
                className="relative flex h-[375px] w-full items-end justify-start overflow-hidden rounded-[40px] bg-[#ebe5d9] p-[28px] xl:h-auto xl:aspect-[1.08654] xl:p-[40px]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1280px) 791px, (min-width: 768px) 58vw, 100vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[105%] bg-[linear-gradient(180deg,rgba(235,229,217,0)_44.82%,rgb(235,229,217)_79.81%)]"
                />
                <p className="relative z-10 w-full text-left font-serif text-[26px] leading-[1.25] font-normal tracking-[-0.03em] text-black xl:text-[32px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
