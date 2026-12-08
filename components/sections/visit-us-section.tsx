"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

const CHECK_ICON_SRC =
  "https://framerusercontent.com/images/gSRt6C3TLPm0ufnwTcEO03kEw0I.png?width=96&height=96";

const STUDIO_MAP_IMAGE =
  "https://framerusercontent.com/images/xRpyHE14fGccFav51lICn7uc8.png?width=1824&height=1240";

const STUDIO_AMENITIES = [
  "Free parking available",
  "Wheelchair accessible",
  "Relaxing waiting area",
] as const;

/**
 * Dentelle Section 14 ("Visit Us"):
 * 2-column studio location showcase pairing the "Visit Our Studio" heading
 * and amenity checklist on the left with a rounded studio map visual,
 * full street address, and rolling-text Google Maps CTA on the right.
 */
export function VisitUsSection() {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="visit-us"
      aria-labelledby="visit-us-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-start justify-between gap-[30px] px-[16px] md:max-w-[990px] md:flex-row md:items-stretch md:gap-[32px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Left Column: Title Block + Studio Amenities Checklist */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-start gap-[24px] md:w-[33%] md:max-w-[448px] md:justify-center xl:justify-between"
        >
          {/* Title Block */}
          <div className="flex w-full flex-col items-start gap-[24px]">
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
                Visit Us
              </span>
            </div>

            <h2
              id="visit-us-heading"
              className="flex w-full flex-wrap items-start gap-x-[8px] text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:flex-col md:gap-x-0 md:text-[42px] xl:flex-row xl:flex-wrap xl:gap-x-[8px] xl:text-[64px]"
            >
              <span>Visit</span>
              <span className="italic">Our Studio</span>
            </h2>

            <p className="w-full max-w-[354px] text-left font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]">
              We smilingly welcome you to treat you to the best service.
            </p>
          </div>

          {/* Amenities Checklist */}
          <ul className="flex w-full flex-col items-start gap-[12px]">
            {STUDIO_AMENITIES.map((amenity) => (
              <li
                key={amenity}
                className="flex items-center justify-start gap-[8px]"
              >
                <span className="relative h-[24px] w-[24px] shrink-0 overflow-hidden">
                  <Image
                    src={CHECK_ICON_SRC}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="24px"
                    className="object-cover object-center"
                  />
                </span>
                <span className="font-sans text-[14px] leading-[1.5] font-medium text-black xl:text-[16px]">
                  {amenity}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column: Studio Map Image + Address & Google Maps CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start gap-[30px] md:w-[62%] md:gap-[76px] xl:w-[66%] xl:max-w-[912px] xl:gap-[64px]"
        >
          {/* Rounded Map / Studio Visual */}
          <div className="relative aspect-[1.87848] w-full overflow-hidden rounded-[32px] bg-[#ebe5d9]">
            <Image
              src={STUDIO_MAP_IMAGE}
              alt="Studio location map for Suite 9 Marsh Street, Bristol"
              fill
              sizes="(min-width: 1280px) 912px, (min-width: 768px) 62vw, calc(min(100vw, 620px) - 32px)"
              className="object-cover object-center"
            />
          </div>

          {/* Bottom Address & CTA Row */}
          <div className="flex w-full flex-col items-start justify-between gap-[24px] md:flex-row md:items-center">
            <h3 className="w-full max-w-[410px] text-left font-serif text-[24px] leading-[1.25] font-normal tracking-[-0.03em] capitalize text-black md:flex-1 md:text-[26px] xl:text-[32px]">
              Suite 9 Marsh Street Bristol, BS 55A United Kingdom
            </h3>

            <a
              href="https://google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsCtaHovered(true)}
              onMouseLeave={() => setIsCtaHovered(false)}
              className="flex shrink-0 items-center justify-center gap-[8px] overflow-hidden rounded-[830px] bg-black px-[24px] py-[12px] text-[#f5f6f3] no-underline"
            >
              <span className="block h-[24px] overflow-hidden">
                <motion.span
                  animate={{ y: isCtaHovered ? -24 : 0 }}
                  transition={ROLL_SPRING}
                  className="flex flex-col items-center will-change-transform"
                >
                  <span className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium text-[#f5f6f3] xl:text-[16px]">
                    Open Google Maps
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium text-[#f5f6f3] xl:text-[16px]"
                  >
                    Open Google Maps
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
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
