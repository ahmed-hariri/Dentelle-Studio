"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const STORY_IMAGES = [
  {
    src: "https://framerusercontent.com/images/P4nRhZtnreoARYTOdfSQ3tdpq50.png?width=1400&height=1750",
    alt: "Calm treatment suite at Dentelle Studio",
  },
  {
    src: "https://framerusercontent.com/images/tgTVYMgqkTWaZJxs6ojOqsuzHZI.jpg?width=736&height=920",
    alt: "Patient consultation in our modern dental studio",
  },
] as const;

interface StandardItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

const STANDARDS: readonly StandardItem[] = [
  {
    id: "never-judge",
    tag: "Accept",
    title: "We Never Judge",
    description: "Haven't been in years? We're just glad you're here now.",
    image:
      "https://framerusercontent.com/images/GqaCpKMGcBDsl9JHv3h205B3Dw.jpg?width=2528&height=1686",
    icon: "https://framerusercontent.com/images/t0h6ztFYRYII2mvNbtHmB2TzrK0.svg?width=24&height=24",
  },
  {
    id: "never-rush",
    tag: "Breathe",
    title: "We Never Rush",
    description:
      "Your visit is your time. Unhurried, unpressured, entirely yours.",
    image:
      "https://framerusercontent.com/images/TNCn0CQLPmv9lK2n2sTZSEvxu4s.jpg?width=2528&height=1686",
    icon: "https://framerusercontent.com/images/L5AuMm7mdvkr9FYzp7WKkMn13XM.svg?width=29&height=29",
  },
  {
    id: "explain-everything",
    tag: "Explain",
    title: "We Explain Everything",
    description:
      "Every procedure, every cost, every option — in plain, honest language.",
    image:
      "https://framerusercontent.com/images/nvjaS7Ql9VAeeLebDclhBwCxQ.jpeg?width=2528&height=1686",
    icon: "https://framerusercontent.com/images/GNnrxnnOZQP7XGfDlmjnZlcbVWY.svg?width=29&height=29",
  },
  {
    id: "listen-first",
    tag: "Listen",
    title: "We Listen First",
    description:
      "Your concerns shape your treatment plan — not the other way around.",
    image:
      "https://framerusercontent.com/images/bTqyKs7YQCFdLu8mcUsmcRnld50.jpg?width=2528&height=1686",
    icon: "https://framerusercontent.com/images/DFVIxpT7ADlqC9M9muoNwiIk4M.png?width=66&height=87",
  },
] as const;

/**
 * Dentelle About Page "Our Story" & "Our Values / Our Standards" sections:
 * Pairs the studio story statement and dual editorial photography with the
 * 4-card values showcase (Accept, Breathe, Explain, Listen).
 */
export function StoryStandardsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Our Story */}
      <section
        aria-labelledby="our-story-heading"
        className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:py-[80px] xl:py-[120px]"
      >
        <div className="flex w-full max-w-[620px] flex-col items-start justify-start gap-[48px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
          {/* Story Header */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-full flex-col items-start justify-between gap-[24px] md:flex-row md:items-end"
          >
            <div className="flex w-full flex-col items-start gap-[20px] md:w-[58%]">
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
                  Our Story
                </span>
              </div>

              <h2
                id="our-story-heading"
                className="w-full max-w-[760px] text-left font-serif text-[36px] leading-[1.05] font-normal text-black md:text-[44px] xl:text-[64px]"
              >
                We build where human comfort meets{" "}
                <span className="italic">clinical precision.</span>
              </h2>
            </div>

            <p className="w-full max-w-[440px] text-left font-sans text-[16px] leading-[1.55] font-normal text-[#151814]/72 xl:text-[18px]">
              We&apos;re not just a dental studio — we&apos;re a philosophy, a
              standard, and a sanctuary for better smiles. Dentelle Studio is
              built for people who want to merge gentle care with advanced
              technology, empathy with expertise, and comfort with lasting
              results.
            </p>
          </motion.div>

          {/* Editorial 2-Image Collage */}
          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2 xl:gap-[32px]">
            {STORY_IMAGES.map((img, idx) => (
              <motion.div
                key={img.src}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: SECTION_EASE,
                }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9] md:rounded-[32px]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1280px) 672px, (min-width: 768px) 46vw, calc(min(100vw, 620px) - 32px)"
                  className="object-cover object-center"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values / Standards */}
      <section
        aria-labelledby="our-standards-heading"
        className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:py-[80px] xl:py-[120px]"
      >
        <div className="flex w-full max-w-[620px] flex-col items-start justify-start gap-[40px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
          {/* Header Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-full flex-col items-start justify-between gap-[20px] md:flex-row md:items-end"
          >
            <div className="flex w-full flex-col items-start gap-[20px] md:w-[55%]">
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
                  Our Values
                </span>
              </div>

              <h2
                id="our-standards-heading"
                className="flex w-full flex-wrap items-start gap-x-[10px] text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
              >
                <span>Our</span>
                <span className="italic">Standards</span>
              </h2>
            </div>

            <p className="w-full max-w-[425px] text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black md:text-right xl:text-[20px]">
              The standards we never compromise. This is what we stand for.
            </p>
          </motion.div>

          {/* 4-Card Standards Grid */}
          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2 xl:gap-[32px]">
            {STANDARDS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: SECTION_EASE,
                }}
                className="group flex flex-col justify-between gap-[24px] overflow-hidden rounded-[24px] bg-[#f1ebdf] p-[20px] xl:p-[28px]"
              >
                {/* Top Row: Tag Pill + Icon */}
                <div className="flex w-full items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-white px-[14px] py-[6px] font-sans text-[13px] leading-none font-medium text-black">
                    {item.tag}
                  </span>

                  <span className="relative flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-black p-[8px]">
                    <Image
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px] object-contain"
                    />
                  </span>
                </div>

                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#ebe5d9]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1280px) 616px, (min-width: 768px) 44vw, calc(min(100vw, 620px) - 72px)"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Copy */}
                <div className="flex flex-col items-start gap-[8px]">
                  <h3 className="font-serif text-[26px] leading-[1.15] font-normal text-black xl:text-[32px]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[15px] leading-[1.5] font-normal text-[#151814]/72 xl:text-[16px]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
