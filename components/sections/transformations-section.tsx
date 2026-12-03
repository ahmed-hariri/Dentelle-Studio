"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

interface TransformationCase {
  id: string;
  title: string;
  href: string;
  beforeImage: string;
  afterImage: string;
  align: "left" | "right";
}

const TRANSFORMATIONS: readonly TransformationCase[] = [
  {
    id: "tooth-restoration",
    title: "Tooth Restoration",
    href: "/transformation/tooth-restoration",
    beforeImage:
      "https://framerusercontent.com/images/1RlTPp5BiN4IYEi5kKAdRz5oA.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/HaJj3cS3JqvSS43KPkyHqhL4g.png?width=2016&height=939",
    align: "left",
  },
  {
    id: "single-tooth-implant",
    title: "Single Tooth Implant",
    href: "/transformation/single-tooth-implant",
    beforeImage:
      "https://framerusercontent.com/images/1dgWIAm7AVjzBw0JTi5Y5Rbhu6A.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/ir15VAhHnqXnzlJRSxec8h4JTFw.png?width=2016&height=939",
    align: "right",
  },
  {
    id: "porcelain-veneers",
    title: "Porcelain Veneers",
    href: "/transformation/porcelain-veneers",
    beforeImage:
      "https://framerusercontent.com/images/ETxWtz93wqUgcpZTt8AefYtqChY.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/HaJj3cS3JqvSS43KPkyHqhL4g.png?width=2016&height=939",
    align: "left",
  },
  {
    id: "clear-aligner-therapy",
    title: "Clear Aligner Therapy",
    href: "/transformation/clear-aligner-therapy",
    beforeImage:
      "https://framerusercontent.com/images/EVQjDRkwhFeBNPqZ5DNThCYMo.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/HaJj3cS3JqvSS43KPkyHqhL4g.png?width=2016&height=939",
    align: "right",
  },
] as const;

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
}

/**
 * Interactive Before/After comparison slider with smooth pointer dragging,
 * keyboard accessibility, and Dentelle's frosted glass tooth drag handle.
 */
function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title,
}: BeforeAfterSliderProps) {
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

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="group relative h-[320px] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[24px] bg-[#e4e6f1] select-none sm:h-[360px] md:h-[340px] xl:h-[414px]"
    >
      {/* After Image (Right / Base Layer) */}
      <Image
        src={afterImage}
        alt={`${title} — after treatment`}
        fill
        draggable={false}
        sizes="(min-width: 1280px) 550px, (min-width: 768px) 40vw, calc(min(100vw, 620px) - 32px)"
        className="pointer-events-none object-cover object-center"
      />

      {/* Before Image (Left / Clipped Layer) */}
      <div
        aria-hidden="true"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={beforeImage}
          alt={`${title} — before treatment`}
          fill
          draggable={false}
          sizes="(min-width: 1280px) 550px, (min-width: 768px) 40vw, calc(min(100vw, 620px) - 32px)"
          className="object-cover object-center"
        />
      </div>

      {/* Vertical Divider Line + Frosted Tooth Handle */}
      <div
        aria-hidden="true"
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
      >
        <div className="h-full w-px bg-white/40" />
        <div
          className={cn(
            "absolute top-1/2 left-1/2 flex h-[55px] w-[55px] -translate-x-1/2 translate-y-[44px] items-center justify-center rounded-full border border-white/50 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.42)_100%)] shadow-[inset_0_0_8px_rgba(255,255,255,0.55),0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-[4px] transition-transform duration-200 xl:translate-y-[78px]",
            isDragging ? "scale-105" : "group-hover:scale-105",
          )}
        >
          <svg
            width="24"
            height="26"
            viewBox="17 16 25 26"
            fill="none"
            className="h-[24px] w-[24px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          >
            <path
              fill="#FFFFFF"
              d="M39.301 19.48c-2.168-2.707-6.671-3.259-9.88-.079l-.199.193-.198-.193c-3.21-3.18-7.713-2.628-9.88.079l-.025.03c-.316.395-.804 1.004-1.2 1.9-.409.926-.706 2.12-.693 3.696.024 3.124 1.266 7.721 5.216 14.71.499.883 1.464 1.404 2.469 1.404a2.934 2.934 0 0 0 2.935-2.81c.038-1.075.16-2.13.446-2.89.286-.762.604-.94.93-.94s.644.178.93.94c.286.76.408 1.815.446 2.89a2.934 2.934 0 0 0 2.935 2.81c1.005 0 1.97-.521 2.47-1.405 3.95-6.988 5.19-11.585 5.215-14.71.013-1.574-.284-2.77-.693-3.694-.396-.897-.883-1.506-1.2-1.901z"
            />
          </svg>
        </div>
      </div>

      {/* Accessible Range Input for Keyboard Control */}
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare before and after for ${title}`}
        className="sr-only"
      />
    </div>
  );
}

/**
 * Dentelle Section 5 ("Transformations"):
 * Sticky centered "Real smiles" display header with black rolling-text pill CTA,
 * framed by 4 alternating left/right staggered interactive Before/After cards.
 */
export function TransformationsSection() {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [isBackgroundBlurred, setIsBackgroundBlurred] = useState(false);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardsContainerRef,
    offset: ["start 85%", "start 35%"],
  });

  const blurPx = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 14],
  );
  const titleScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.96],
  );
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.45],
  );
  const titleFilter = useMotionTemplate`blur(${blurPx}px)`;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const blurred = latest > 0.35;
    setIsBackgroundBlurred((prev) => (prev === blurred ? prev : blurred));
  });

  return (
    <section
      aria-labelledby="transformations-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pb-[60px] md:pb-[120px]"
    >
      <div className="relative flex w-full max-w-[620px] flex-col items-center justify-center px-[16px] md:max-w-[990px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Sticky Center Title Block — blurs into background as cards scroll past */}
        <motion.div
          style={{
            filter: titleFilter,
            scale: titleScale,
            opacity: titleOpacity,
          }}
          className={cn(
            "sticky top-0 z-10 flex h-screen w-full items-center justify-center will-change-[filter,transform,opacity]",
            isBackgroundBlurred && "pointer-events-none",
          )}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-full max-w-[390px] flex-col items-center justify-center gap-[32px] md:max-w-[483px] md:gap-[40px]"
          >
            <div className="flex w-full flex-col items-center justify-center gap-[20px]">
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
                  Transformations
                </span>
              </div>

              {/* Heading: Real smiles */}
              <h2
                id="transformations-heading"
                className="flex flex-wrap items-center justify-center gap-x-[10px] text-center font-serif text-[56px] leading-[0.804] font-normal capitalize text-black md:text-[66px] xl:text-[112px]"
              >
                <span>Real</span>
                <span className="italic">smiles</span>
              </h2>

              {/* Subtitle */}
              <p className="w-full max-w-[446px] text-center font-sans text-[18px] leading-[1.4] font-normal text-[#151814] xl:text-[20px]">
                No filters. No retouching. Just honest results from real
                patients who trusted us with their smile.
              </p>
            </div>

            {/* Black Pill CTA Button with Rolling Label + Circle-to-Point Dot */}
            <Link
              href="/transformation"
              onMouseEnter={() => setIsCtaHovered(true)}
              onMouseLeave={() => setIsCtaHovered(false)}
              className="flex items-center justify-center gap-[8px] overflow-hidden rounded-[830px] bg-black px-[24px] py-[12px] text-[#f5f6f3] no-underline"
            >
              <span className="block h-[24px] overflow-hidden">
                <motion.span
                  animate={{ y: isCtaHovered ? -24 : 0 }}
                  transition={ROLL_SPRING}
                  className="flex flex-col items-center will-change-transform"
                >
                  <span className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-[#f5f6f3] xl:text-[16px]">
                    See All Transformations
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-[#f5f6f3] xl:text-[16px]"
                  >
                    See All Transformations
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
                      ? "rgba(245, 246, 243, 1)"
                      : "rgba(245, 246, 243, 0)",
                  }}
                  transition={ROLL_SPRING}
                  className="block rounded-full border-solid border-[#f5f6f3]"
                />
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* 4 Staggered Left / Right Before-After Cards */}
        <div
          ref={cardsContainerRef}
          className="relative z-20 flex w-full flex-col gap-[36px] md:gap-[64px] xl:gap-[88px]"
        >
          {TRANSFORMATIONS.map((item) => (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: SECTION_EASE }}
              className={cn(
                "flex w-full flex-col",
                item.align === "left" ? "md:items-start" : "md:items-end",
              )}
            >
              <div className="flex w-full flex-col items-start gap-[20px] md:w-[40%]">
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  title={item.title}
                />
                <Link
                  href={item.href}
                  className="w-full text-left font-serif text-[28px] leading-[1.1] font-normal tracking-[-0.03em] capitalize text-[#151814] no-underline transition-opacity duration-200 hover:opacity-70 md:text-[30px] xl:text-[40px]"
                >
                  {item.title}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
