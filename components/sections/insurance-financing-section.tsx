"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

const FEATURE_CARDS = [
  {
    id: "billing-insurance",
    title: "Billing & Insurance",
    description:
      "We accept a wide range of major dental insurance plans. Our team will handle all direct billing and insurance claims on your behalf.",
  },
  {
    id: "flexible-financing",
    title: "Flexible Financing",
    description:
      "No insurance? No problem. We offer low-interest payment plans and monthly options so cost never stands between you and your oral health.",
  },
] as const;

const FEATURE_IMAGE =
  "https://framerusercontent.com/images/GifLRrMuSjYMIkfCEyQ4WRmroE.jpeg?width=2528&height=1686";

/**
 * Dentelle Section 10 ("Insurance & Financing"):
 * Asymmetric 2-column layout pairing a left-aligned serif header, rolling-text
 * black pill CTA, and two warm #f1ebdf feature cards alongside a large rounded
 * editorial clinic portrait.
 */
export function InsuranceFinancingSection() {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="insurance-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-start justify-between gap-[32px] px-[16px] md:max-w-[990px] md:flex-row md:items-stretch md:gap-[32px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Left Column: Title Block + CTA + Two Beige Feature Cards */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-between gap-[24px] md:w-[46%] md:max-w-[630px] md:gap-[40px]"
        >
          {/* Top Title & CTA */}
          <div className="flex w-full flex-col items-start gap-[30px] xl:gap-[40px]">
            <div className="flex w-full flex-col items-start gap-[20px]">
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
                  Insurance &amp; Financing
                </span>
              </div>

              {/* Split Normal/Italic Heading */}
              <h2
                id="insurance-heading"
                className="flex w-full flex-col items-start text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
              >
                <span>Quality care</span>
                <span className="italic">within reach.</span>
              </h2>

              {/* Description */}
              <p className="w-full text-left font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]">
                Quality dentistry shouldn&apos;t be a luxury. We make paying for
                your smile simple, transparent, and stress-free.
              </p>
            </div>

            {/* Black Pill CTA */}
            <Link
              href="/contact"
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
                    Contact With Us
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-[#f5f6f3] xl:text-[16px]"
                  >
                    Contact With Us
                  </span>
                </motion.span>
              </span>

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
          </div>

          {/* Bottom 2 Feature Cards */}
          <div className="grid w-full grid-cols-1 gap-[16px] sm:grid-cols-2">
            {FEATURE_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col items-start justify-start gap-[10px] rounded-[16px] bg-[#f1ebdf] p-[16px] md:p-[24px]"
              >
                <h3 className="w-full text-left font-serif text-[24px] leading-[1.2] font-normal text-black xl:text-[28px]">
                  {card.title}
                </h3>
                <p className="w-full text-left font-sans text-[15px] leading-[1.5] font-normal text-[#151814]/72 xl:text-[16px]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Large Rounded Editorial Portrait */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.08, ease: SECTION_EASE }}
          className="relative aspect-[1.06548] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9] md:aspect-auto md:h-[580px] md:w-[47%] md:max-w-[650px] xl:h-[650px]"
        >
          <Image
            src={FEATURE_IMAGE}
            alt="Dentist consulting with patient about flexible dental care options"
            fill
            sizes="(min-width: 1280px) 650px, (min-width: 768px) 47vw, 100vw"
            style={{ objectPosition: "71.1% 43.5%" }}
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
