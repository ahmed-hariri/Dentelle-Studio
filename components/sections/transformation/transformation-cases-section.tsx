"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const TOOTH_HANDLE_SRC =
  "https://framerusercontent.com/images/Xx2egI4lm0v4icZrPS4tXUG7rU.svg?width=87&height=87";

interface CaseStudy {
  id: string;
  concern: string;
  title: string;
  description: string;
  result: string;
  duration: string;
  href: string;
  beforeImage: string;
  afterImage: string;
}

const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: "tooth-restoration",
    concern: "Cracked molar",
    title: "Tooth Restoration",
    description:
      "A cracked molar saved from extraction with a micro-surgical root canal and custom porcelain crown.",
    result: "Full function restored",
    duration: "Two Visit",
    href: "/transformation/tooth-restoration",
    beforeImage:
      "https://framerusercontent.com/images/1RlTPp5BiN4IYEi5kKAdRz5oA.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/HaJj3cS3JqvSS43KPkyHqhL4g.png?width=2016&height=939",
  },
  {
    id: "single-tooth-implant",
    concern: "Missing molar, difficulty chewing",
    title: "Single Tooth Implant",
    description:
      "A missing molar replaced with a titanium implant and custom crown that feels exactly like a natural tooth.",
    result: "Full chewing function",
    duration: "2 Weeks",
    href: "/transformation/single-tooth-implant",
    beforeImage:
      "https://framerusercontent.com/images/1dgWIAm7AVjzBw0JTi5Y5Rbhu6A.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/ir15VAhHnqXnzlJRSxec8h4JTFw.png?width=2016&height=939",
  },
  {
    id: "porcelain-veneers",
    concern: "Stained, uneven front teeth",
    title: "Porcelain Veneers",
    description:
      "Six hand-crafted porcelain veneers that turned a stained, uneven smile into a natural work of art.",
    result: "Symmetrical smile",
    duration: "2 Weeks",
    href: "/transformation/porcelain-veneers",
    beforeImage:
      "https://framerusercontent.com/images/ETxWtz93wqUgcpZTt8AefYtqChY.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/HaJj3cS3JqvSS43KPkyHqhL4g.png?width=2016&height=939",
  },
  {
    id: "clear-aligner-therapy",
    concern: "Stained, uneven front teeth",
    title: "Clear Aligner Therapy",
    description:
      "Nine months of nearly invisible clear aligners that straightened crowded teeth without a single bracket.",
    result: "Straight, confident smile",
    duration: "9 Months",
    href: "/transformation/clear-aligner-therapy",
    beforeImage:
      "https://framerusercontent.com/images/EVQjDRkwhFeBNPqZ5DNThCYMo.png?width=2016&height=939",
    afterImage:
      "https://framerusercontent.com/images/HaJj3cS3JqvSS43KPkyHqhL4g.png?width=2016&height=939",
  },
] as const;

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
}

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
      aria-label={`Before and after comparison for ${title}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative h-[240px] w-full cursor-ew-resize touch-none overflow-hidden rounded-[24px] bg-[#e4e6f1] select-none focus-visible:ring-2 focus-visible:ring-black focus-visible:outline-none sm:h-[290px] xl:h-[324px]"
    >
      {/* After Image (Full Background) */}
      <Image
        src={afterImage}
        alt={`${title} after treatment`}
        fill
        draggable={false}
        sizes="(min-width: 1280px) 672px, (min-width: 768px) 46vw, calc(min(100vw, 620px) - 32px)"
        className="pointer-events-none object-cover object-center"
      />

      {/* Before Image (Clipped to Slider Position) */}
      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={beforeImage}
          alt={`${title} before treatment`}
          fill
          draggable={false}
          sizes="(min-width: 1280px) 672px, (min-width: 768px) 46vw, calc(min(100vw, 620px) - 32px)"
          className="object-cover object-center"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-[16px] left-[16px] rounded-full bg-black/45 px-[12px] py-[4px] font-sans text-[12px] font-medium text-[#f5f6f3] backdrop-blur-[8px]">
        Before
      </span>
      <span className="pointer-events-none absolute top-[16px] right-[16px] rounded-full bg-black/45 px-[12px] py-[4px] font-sans text-[12px] font-medium text-[#f5f6f3] backdrop-blur-[8px]">
        After
      </span>

      {/* Divider Line & Dentelle Tooth Drag Handle */}
      <div
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
      >
        <div className="h-full w-[2px] bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.3)]" />
        <div className="absolute top-1/2 left-1/2 flex h-[48px] w-[48px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <Image
            src={TOOTH_HANDLE_SRC}
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            draggable={false}
            className="h-[48px] w-[48px] drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)]"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Dentelle Transformation Page "Before & After" section (`framer-tui2gr`):
 * Centered "Real smiles" heading block on `#fcfdf6`, followed by a 2-column
 * grid of borderless `framer-vYSnS` case cards pairing the 324px before/after
 * slider with muted concern label, serif title, description, hairline divider,
 * and inline Result / Duration metadata.
 */
export function TransformationCasesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="before-after-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-[60px] pb-0 md:pt-0 md:pb-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[30px] px-[16px] md:max-w-[990px] md:gap-[40px] md:px-[30px] xl:max-w-[1440px] xl:gap-[120px] xl:px-[32px]">
        {/* Centered Header Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-center justify-center gap-[20px] text-center"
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
              Before &amp; After
            </span>
          </div>

          <h2
            id="before-after-heading"
            className="flex w-full flex-wrap items-center justify-center gap-x-[10px] text-center font-serif text-[42px] leading-none font-normal capitalize text-black md:text-[64px] xl:text-[80px]"
          >
            <span>Real</span>
            <span className="italic">smiles</span>
          </h2>

          <p className="w-full text-center font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]">
            Drag the slider to see what&apos;s possible
          </p>
        </motion.div>

        {/* 2-Column Case Cards Grid (framer-1htotba) */}
        <div className="grid w-full grid-cols-1 gap-x-[32px] gap-y-[24px] md:grid-cols-2 md:gap-y-[64px]">
          {CASE_STUDIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: prefersReducedMotion ? 0 : (idx % 2) * 0.08,
                ease: SECTION_EASE,
              }}
              className="group flex w-full flex-col items-start overflow-hidden rounded-[32px]"
            >
              {/* Slider Image Wrap */}
              <div className="w-full overflow-hidden rounded-[32px]">
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  title={item.title}
                />
              </div>

              {/* Clickable Text Block (framer-1uih4hz) */}
              <Link
                href={item.href}
                className="flex w-full flex-col items-start gap-[24px] rounded-[32px] p-[20px] no-underline transition-opacity duration-200 hover:opacity-80 md:gap-[32px] md:p-[24px]"
              >
                <span className="font-sans text-[14px] leading-[1.4] font-normal text-[#151814]/64">
                  {item.concern}
                </span>

                <div className="flex w-full flex-col items-start gap-[12px]">
                  <h3 className="w-full text-left font-serif text-[28px] leading-[1.1] font-normal text-black md:text-[32px] xl:text-[40px]">
                    {item.title}
                  </h3>
                  <p className="w-full text-left font-sans text-[15px] leading-[1.5] font-normal text-[#151814]/72 xl:text-[18px]">
                    {item.description}
                  </p>
                </div>

                {/* Hairline Divider (Line 11) */}
                <div className="h-[1px] w-full bg-[#151814]/20" />

                {/* Inline Result & Duration Row (framer-1b1eqba) */}
                <div className="flex w-full flex-wrap items-center justify-between gap-x-[16px] gap-y-[8px]">
                  <div className="flex items-center gap-[4px] font-sans text-[14px] leading-[1.5] font-medium text-black xl:text-[16px]">
                    <span className="text-[#151814]/64">Result:</span>
                    <span>{item.result}</span>
                  </div>

                  <div className="flex items-center gap-[4px] font-sans text-[14px] leading-[1.5] font-medium text-black xl:text-[16px]">
                    <span className="text-[#151814]/64">Duration:</span>
                    <span>{item.duration}</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
