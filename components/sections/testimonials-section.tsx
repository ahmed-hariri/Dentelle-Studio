"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const CARD_TRANSITION = {
  duration: 0.55,
  ease: SECTION_EASE,
};

const INACTIVE_CARD_WIDTH = 280;
const CARD_GAP = 16;
const CARD_STEP = INACTIVE_CARD_WIDTH + CARD_GAP;

interface TestimonialItem {
  id: string;
  name: string;
  treatment: string;
  quote: string;
  image: string;
}

const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "lisa-kowalski",
    name: "Lisa Kowalski",
    treatment: "Single Tooth Implant",
    quote:
      "Lost a molar in my 40s and lived with the gap for years. The implant feels exactly like my real tooth — actually, better. I can eat steak again. I forget it's even there.",
    image:
      "https://framerusercontent.com/images/xUIOAwnt2Q1EiaskCKSa2hdF2I.jpeg?width=2528&height=1686",
  },
  {
    id: "jenna-ortega",
    name: "Jenna Ortega",
    treatment: "6 Porcelain Veneers",
    quote:
      "I cried when I saw my veneers. Not because they looked different — because they looked like me. Just better. Nobody can tell I had work done. They just think I got lucky with genetics.",
    image:
      "https://framerusercontent.com/images/GqaCpKMGcBDsl9JHv3h205B3Dw.jpg?width=2528&height=1686",
  },
  {
    id: "sarah-mitchell",
    name: "Sarah Mitchell",
    treatment: "Deep Cleaning",
    quote:
      "8 years of avoiding. Zero judgment. Now I go every six months without thinking twice.",
    image:
      "https://framerusercontent.com/images/7LutPGPzg4pIiddGlM5joFbbM.jpg?width=2528&height=1686",
  },
  {
    id: "jessica-reynolds",
    name: "Jessica Reynolds",
    treatment: "Teeth Whitening",
    quote:
      "One hour. That's it. I walked in with coffee-stained teeth and walked out looking like a movie star. My confidence went through the roof. Best money I've ever spent on myself.",
    image:
      "https://framerusercontent.com/images/prsHNjkrlx0Bw3NFHW9GwBT4wU.jpg?width=2528&height=1686",
  },
  {
    id: "emily-thompson",
    name: "Emily Thompson",
    treatment: "Clear Aligner Therapy",
    quote:
      "Straightened my crowded teeth in 9 months and nobody even noticed I was wearing aligners. My only regret is not doing it sooner. I smile in photos now without even thinking about it.",
    image:
      "https://framerusercontent.com/images/tRSvGBZS67l7l0eukQ2wNeVyuM.jpg?width=2340&height=1560",
  },
] as const;

const BG_IMAGE =
  "https://framerusercontent.com/images/N78uD3a5rJw5gpamO0fIh5s3I.png?width=2880&height=1840";

function FiveStars() {
  return (
    <div
      aria-label="5 out of 5 stars"
      className="flex items-center justify-start gap-[4px]"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="currentColor"
          className="h-[18px] w-[18px] shrink-0 text-black"
        >
          <path d="M9 1.5l2.318 4.696 5.182.753-3.75 3.655.885 5.161L9 13.328l-4.635 2.437.885-5.161L1.5 6.949l5.182-.753L9 1.5z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Dentelle Section 9 ("Testimonials"):
 * Sticky full-viewport botanical backdrop & display header ("Stories by Patient")
 * that fades cleanly as the full-bleed 5-card horizontal review deck scrolls into
 * view (800px centered active card flanked by 280px portrait cards bleeding off
 * the viewport edges), with rounded-square arrow controls and a mobile carousel.
 */
export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const deckRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start 92%", "start 32%"],
  });

  const blurPx = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 10],
  );
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    prefersReducedMotion ? [1, 1] : [1, 0],
  );
  const titleScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.96],
  );
  const titleFilter = useMotionTemplate`blur(${blurPx}px)`;

  function handlePrev() {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1,
    );
  }

  function handleNext() {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1,
    );
  }

  const activeItem = TESTIMONIALS[activeIndex];
  const centerOffsetX = (2 - activeIndex) * CARD_STEP;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fbfcf7] pb-[80px] xl:pb-0"
    >
      {/* Sticky Full-Viewport Backdrop & Display Header */}
      <div className="relative flex w-full flex-col items-center justify-center py-[60px] md:py-[80px] xl:sticky xl:top-0 xl:z-10 xl:h-screen xl:py-0">
        {/* Subtle Botanical Texture Background on md+ */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
        >
          <Image
            src={BG_IMAGE}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <motion.div
          style={{
            filter: titleFilter,
            opacity: titleOpacity,
            scale: titleScale,
          }}
          className="relative z-10 flex w-full max-w-[620px] flex-col items-center justify-center gap-[20px] px-[16px] will-change-[filter,transform,opacity] md:max-w-[990px] md:px-[30px] xl:max-w-[1440px]"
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
              Testimonials
            </span>
          </div>

          {/* Display Heading: Stories by Patient */}
          <h2
            id="testimonials-heading"
            className="flex flex-wrap items-center justify-center gap-x-[14px] text-center font-serif text-[52px] leading-[0.82] font-normal capitalize text-black md:text-[66px] xl:text-[112px]"
          >
            <span>Stories by</span>
            <span className="italic">Patient</span>
          </h2>

          {/* Subtitle */}
          <p className="w-full max-w-[446px] text-center font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]">
            No filters. No retouching. Just honest results from real patients
            who trusted us with their smile.
          </p>
        </motion.div>
      </div>

      {/* Interactive Card Deck Layer */}
      <div
        ref={deckRef}
        className="relative z-20 flex w-full flex-col items-center justify-center xl:min-h-screen xl:py-[80px]"
      >
        {/* Mobile & Tablet (< xl): Single Active Card Carousel */}
        <div className="flex w-full max-w-[620px] flex-col items-center gap-[24px] px-[16px] md:max-w-[760px] md:px-[30px] xl:hidden">
          <div className="w-full overflow-hidden rounded-[20px] bg-[#f1ebdf] p-[12px] md:rounded-[24px] md:p-[20px]">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeItem.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: SECTION_EASE }}
                className="flex w-full flex-col gap-[20px]"
              >
                <div className="relative aspect-[1.6] w-full overflow-hidden rounded-[14px] bg-[#e5dfd2]">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.name}
                    fill
                    sizes="(max-width: 1279px) 92vw, 1px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex w-full flex-col items-start gap-[28px] p-[8px] md:p-[12px]">
                  <div className="flex flex-col items-start gap-[20px]">
                    <FiveStars />
                    <blockquote className="text-left font-serif text-[24px] leading-[1.2] font-normal text-black md:text-[28px]">
                      &ldquo;{activeItem.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="flex w-full items-baseline justify-between gap-[12px]">
                    <p className="font-serif text-[24px] leading-[1.1] font-normal italic text-black md:text-[28px]">
                      {activeItem.name}
                    </p>
                    <p className="font-sans text-[14px] leading-[1.4] font-normal tracking-[0.02em] capitalize text-[#151814]/80 md:text-[16px]">
                      {activeItem.treatment}
                    </p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Mobile/Tablet Navigation Controls */}
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-[8px]">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial from ${item.name}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  className={cn(
                    "h-[4px] cursor-pointer rounded-full transition-all duration-300",
                    idx === activeIndex
                      ? "w-[28px] bg-black"
                      : "w-[10px] bg-black/20 hover:bg-black/40",
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-[12px]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[8px] bg-[#f1ebdf] text-black transition-colors hover:bg-[#e5dfd2]"
              >
                <ArrowLeft className="h-[16px] w-[16px]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[8px] bg-[#f1ebdf] text-black transition-colors hover:bg-[#e5dfd2]"
              >
                <ArrowRight className="h-[16px] w-[16px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop (xl+): Full-Bleed 5-Card Horizontal Expandable Deck */}
        <div className="hidden w-full flex-col items-center justify-center gap-[32px] xl:flex">
          <div className="flex w-full items-center justify-center overflow-x-clip">
            <motion.div
              animate={{ x: centerOffsetX }}
              transition={CARD_TRANSITION}
              className="flex w-max items-center justify-center gap-[16px] will-change-transform"
            >
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    transition={CARD_TRANSITION}
                    onClick={() => {
                      if (!isActive) setActiveIndex(idx);
                    }}
                    role={isActive ? undefined : "button"}
                    tabIndex={isActive ? undefined : 0}
                    onKeyDown={(e) => {
                      if (!isActive && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    aria-label={
                      isActive
                        ? undefined
                        : `Expand testimonial from ${item.name}`
                    }
                    className={cn(
                      "relative shrink-0 overflow-hidden rounded-[24px] bg-[#f1ebdf]",
                      isActive
                        ? "flex h-[518px] w-[800px] flex-row items-stretch justify-between p-[20px]"
                        : "group h-[350px] w-[280px] cursor-pointer",
                    )}
                  >
                    {isActive ? (
                      <>
                        {/* Active Left Content */}
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, x: -16 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.45, ease: SECTION_EASE }}
                          className="flex w-[52%] flex-col items-start justify-between p-[24px]"
                        >
                          <div className="flex flex-col items-start gap-[36px]">
                            <FiveStars />
                            <blockquote className="text-left font-serif text-[28px] leading-[1.2] font-normal text-black">
                              &ldquo;{item.quote}&rdquo;
                            </blockquote>
                          </div>

                          {/* Side-by-side Name & Treatment matching Dentelle */}
                          <div className="flex w-full items-baseline justify-between gap-[12px]">
                            <p className="font-serif text-[28px] leading-[1.1] font-normal italic text-black">
                              {item.name}
                            </p>
                            <p className="font-sans text-[15px] leading-[1.4] font-normal capitalize text-[#151814]/80">
                              {item.treatment}
                            </p>
                          </div>
                        </motion.div>

                        {/* Active Right Portrait */}
                        <div className="relative h-full w-[46%] shrink-0 overflow-hidden rounded-[16px] bg-[#e5dfd2]">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="368px"
                            className="object-cover object-center"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Inactive 280x350 Portrait Card with Warm Beige Fade */}
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="280px"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(241,235,223,0)_40%,rgb(241,235,223)_78%)]"
                        />
                        <div className="absolute inset-x-0 bottom-[22px] z-10 flex flex-col items-center gap-[6px] px-[16px] text-center">
                          <p className="font-serif text-[26px] leading-[1.1] font-normal italic text-black">
                            {item.name}
                          </p>
                          <p className="font-sans text-[14px] leading-[1.3] font-normal tracking-[0.01em] capitalize text-[#151814]/80">
                            {item.treatment}
                          </p>
                        </div>
                      </>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Rounded-Square Prev / Next Arrow Controls */}
          <div className="flex items-center justify-center gap-[12px]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[8px] bg-[#f1ebdf] text-black transition-colors duration-200 hover:bg-[#e5dfd2]"
            >
              <ArrowLeft className="h-[16px] w-[16px]" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[8px] bg-[#f1ebdf] text-black transition-colors duration-200 hover:bg-[#e5dfd2]"
            >
              <ArrowRight className="h-[16px] w-[16px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
