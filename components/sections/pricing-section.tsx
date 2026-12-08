"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  priceWhole: string;
  priceCents: string;
  cadence: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  variant: "light" | "dark";
}

const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: "essential-care",
    name: "Essential Care",
    subtitle: "For new patients starting their journey",
    priceWhole: "$99.",
    priceCents: "00",
    cadence: "/visit",
    features: [
      "Full dental examination",
      "Professional cleaning",
      "Digital X-rays",
      "Oral health review",
    ],
    ctaLabel: "Book Essential Care",
    ctaHref: "/contact",
    variant: "light",
  },
  {
    id: "premium-care",
    name: "Premium Care",
    subtitle: "For patients wanting full transformation",
    priceWhole: "$399.",
    priceCents: "00",
    cadence: "/visit",
    features: [
      "Laser teeth whitening",
      "Custom night guard",
      "Smile design consultation",
      "Aftercare support kit",
    ],
    ctaLabel: "Book Premium Care",
    ctaHref: "/contact",
    variant: "dark",
  },
] as const;

interface PricingCtaButtonProps {
  href: string;
  label: string;
  variant: "light" | "dark";
}

function PricingCtaButton({ href, label, variant }: PricingCtaButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isDarkCard = variant === "dark";

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "flex w-full items-center justify-center gap-[8px] overflow-hidden rounded-[830px] px-[24px] py-[12px] no-underline md:w-auto",
        isDarkCard ? "bg-[#f5f6f3] text-black" : "bg-black text-[#f5f6f3]",
      )}
    >
      <span className="block h-[24px] overflow-hidden">
        <motion.span
          animate={{ y: isHovered ? -24 : 0 }}
          transition={ROLL_SPRING}
          className="flex flex-col items-center will-change-transform"
        >
          <span
            className={cn(
              "block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize xl:text-[16px]",
              isDarkCard ? "text-black" : "text-[#f5f6f3]",
            )}
          >
            {label}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize xl:text-[16px]",
              isDarkCard ? "text-black" : "text-[#f5f6f3]",
            )}
          >
            {label}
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
            width: isHovered ? 5 : 8,
            height: isHovered ? 5 : 8,
            borderWidth: isHovered ? 2.5 : 1,
            backgroundColor: isHovered
              ? isDarkCard
                ? "rgba(0, 0, 0, 1)"
                : "rgba(245, 246, 243, 1)"
              : isDarkCard
                ? "rgba(0, 0, 0, 0)"
                : "rgba(245, 246, 243, 0)",
          }}
          transition={ROLL_SPRING}
          className={cn(
            "block rounded-full border-solid",
            isDarkCard ? "border-black" : "border-[#f5f6f3]",
          )}
        />
      </span>
    </Link>
  );
}

interface PricingSectionProps {
  /**
   * "section" for the homepage split-aligned header;
   * "hero" for the dedicated /pricing page centered oversized H1 hero.
   */
  variant?: "section" | "hero";
}

/**
 * Dentelle Section 8 ("Pricing") & `/pricing` Hero:
 * Transparent two-tier pricing showcase featuring a split-aligned or centered
 * hero serif header and a unified #f1ebdf rounded-[40px] container pairing
 * Essential Care on warm beige with an elevated black Premium Care card.
 */
export function PricingSection({ variant = "section" }: PricingSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const isHero = variant === "hero";

  return (
    <section
      aria-labelledby="pricing-heading"
      className={cn(
        "relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6]",
        isHero
          ? "pt-[136px] pb-[60px] md:pt-[160px] md:pb-[80px] xl:pt-[192px] xl:pb-[120px]"
          : "py-[60px] md:py-[80px] xl:py-[120px]",
      )}
    >
      <div
        className={cn(
          "flex w-full max-w-[620px] flex-col items-center justify-center px-[16px] md:max-w-[990px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]",
          isHero
            ? "gap-[60px] md:gap-[80px] xl:gap-[120px]"
            : "gap-[30px] md:gap-[64px]",
        )}
      >
        {/* Header Row */}
        {isHero ? (
          <div className="flex w-full flex-col items-center justify-center gap-[24px] text-center md:gap-[32px]">
            <div className="flex w-full flex-col items-center justify-start gap-[20px] md:gap-[24px]">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: SECTION_EASE }}
                className="flex items-center justify-center gap-[4px]"
              >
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
                  Pricing
                </span>
              </motion.div>

              <motion.h1
                id="pricing-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.06,
                  ease: SECTION_EASE,
                }}
                className="flex w-full flex-wrap items-center justify-center gap-x-[12px] text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-black md:gap-x-[16px] md:text-[90px] xl:gap-x-[20px] xl:text-[140px]"
              >
                <span>Transparent</span>
                <span className="italic">Pricing</span>
              </motion.h1>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: SECTION_EASE }}
              className="w-full max-w-[680px] text-center font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]"
            >
              Every treatment plan comes with clear costs upfront. Here&apos;s
              what you can expect.
            </motion.p>
          </div>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-full flex-col items-center justify-between gap-[20px] md:flex-row md:items-end"
          >
            {/* Left: Eyebrow + Split Normal/Italic Heading */}
            <div className="flex w-full flex-col items-center justify-start gap-[20px] md:w-[58%] md:items-start">
              <div className="flex items-center justify-center gap-[4px] md:justify-start">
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
                  Pricing
                </span>
              </div>

              <h2
                id="pricing-heading"
                className="flex w-full flex-col items-center text-center font-serif text-[36px] leading-none font-normal capitalize text-black md:max-w-[363px] md:items-start md:text-left md:text-[42px] xl:text-[64px]"
              >
                <span>Transparent</span>
                <span className="italic">Pricing</span>
              </h2>
            </div>

            {/* Right: Subtitle */}
            <p className="w-full text-center font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black md:max-w-[291px] md:text-right xl:text-[20px]">
              Every treatment plan comes with clear costs upfront. Here&apos;s
              what you can expect.
            </p>
          </motion.div>
        )}

        {/* Unified Two-Tier Pricing Card Wrapper */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col gap-[32px] rounded-[40px] bg-[#f1ebdf] p-[16px] md:flex-row md:gap-0 md:p-[24px]"
        >
          {PRICING_TIERS.map((tier) => {
            const isDark = tier.variant === "dark";

            return (
              <article
                key={tier.id}
                className={cn(
                  "flex flex-1 flex-col items-start justify-start gap-[24px] md:gap-[32px]",
                  isDark
                    ? "rounded-[32px] bg-black p-[20px] md:p-[40px]"
                    : "p-[16px] md:p-[40px]",
                )}
              >
                {/* Plan Title & Subtitle */}
                <div className="flex w-full flex-col items-start gap-[16px]">
                  <h3
                    className={cn(
                      "w-full text-left font-serif text-[24px] leading-[1.25] font-normal tracking-[-0.03em] capitalize md:text-[26px] xl:text-[32px]",
                      isDark ? "text-[#f5f6f3]" : "text-black",
                    )}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "w-full text-left font-sans text-[18px] leading-[1.4] font-normal xl:text-[20px]",
                      isDark ? "text-[#f5f6f3]/64" : "text-[#151814]/64",
                    )}
                  >
                    {tier.subtitle}
                  </p>
                </div>

                {/* Price Amount */}
                <div className="flex w-full items-end justify-start">
                  <p
                    className={cn(
                      "font-serif text-[52px] leading-[1.0625] font-normal tracking-[-0.02em] tabular-nums md:text-[64px]",
                      isDark ? "text-[#f5f6f3]" : "text-black",
                    )}
                  >
                    {tier.priceWhole}
                    <span
                      className={
                        isDark ? "text-[#f5f6f3]/64" : "text-[#151814]/48"
                      }
                    >
                      {tier.priceCents}
                    </span>
                  </p>
                  <span
                    className={cn(
                      "mb-[6px] font-sans text-[18px] leading-[1.4] font-normal xl:text-[20px]",
                      isDark ? "text-[#f5f6f3]/64" : "text-[#151814]/48",
                    )}
                  >
                    {tier.cadence}
                  </span>
                </div>

                {/* Top Divider */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "h-px w-full",
                    isDark ? "bg-[#f5f6f3]/16" : "bg-[#151814]/16",
                  )}
                />

                {/* Included Features */}
                <div className="flex w-full flex-col items-start gap-[20px]">
                  <p
                    className={cn(
                      "w-full text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] xl:text-[20px]",
                      isDark ? "text-[#f5f6f3]" : "text-black",
                    )}
                  >
                    What&apos;s included:
                  </p>

                  <ul className="flex w-full flex-col items-start gap-[12px]">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center justify-start gap-[8px]"
                      >
                        <svg
                          aria-hidden="true"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          className={cn(
                            "h-[24px] w-[24px] shrink-0",
                            isDark ? "text-[#f5f6f3]" : "text-black",
                          )}
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                            d="m5 14 3.5 3.5L19 6.5"
                          />
                        </svg>
                        <span
                          className={cn(
                            "font-sans text-[14px] leading-[1.42857] font-normal tracking-[-0.03em] capitalize md:text-[16px] md:leading-[1.5] md:tracking-[0.03em]",
                            isDark ? "text-[#f5f6f3]" : "text-black",
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Divider */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "h-px w-full",
                    isDark ? "bg-[#f5f6f3]/16" : "bg-[#151814]/16",
                  )}
                />

                {/* Rolling-Text Pill CTA */}
                <PricingCtaButton
                  href={tier.ctaHref}
                  label={tier.ctaLabel}
                  variant={tier.variant}
                />
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
