"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

interface TechnologyItem {
  id: string;
  title: string;
  image: string;
}

const TECHNOLOGIES: readonly TechnologyItem[] = [
  {
    id: "itero-scanning",
    title: "iTero Digital Scanning",
    image:
      "https://framerusercontent.com/images/YPN6xxc66gnDevmCDVlKfIJPSDk.png?width=864&height=1040",
  },
  {
    id: "cad-cam",
    title: "CAD/CAM Restorations",
    image:
      "https://framerusercontent.com/images/mgBhzmrf5RcNb5LfuAfRlJeszs.png?width=648&height=780",
  },
  {
    id: "3d-cbct",
    title: "3D CBCT Scan",
    image:
      "https://framerusercontent.com/images/S6mwrXybyOm89q6XkJ8E25j4qNM.png?width=648&height=780",
  },
  {
    id: "low-radiation-xrays",
    title: "Low Radiation X-rays",
    image:
      "https://framerusercontent.com/images/8fP3P57824ld6aHdiBoIh3tHzoo.jpg?width=2528&height=1686",
  },
] as const;

/**
 * Dentelle About Page "Advanced Care" section:
 * Showcases 4 modern digital dentistry tools ("Modern tools for gentler
 * treatment.") in a clean 4-column editorial portrait grid.
 */
export function TechnologySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="technology-heading"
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
                Advanced Care
              </span>
            </div>

            <h2
              id="technology-heading"
              className="flex w-full flex-col items-start text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
            >
              <span>Modern tools for</span>
              <span className="italic">gentler treatment.</span>
            </h2>
          </div>

          <p className="w-full max-w-[425px] text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black md:text-right xl:text-[20px]">
            We invest in digital dentistry to make your care faster, safer, and
            more comfortable.
          </p>
        </motion.div>

        {/* 4-Column Technology Grid */}
        <div className="grid w-full grid-cols-1 gap-[24px] sm:grid-cols-2 xl:grid-cols-4 xl:gap-[28px]">
          {TECHNOLOGIES.map((item, idx) => (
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
              className="group flex flex-col items-start gap-[16px]"
            >
              <div className="relative aspect-[0.83] w-full overflow-hidden rounded-[24px] bg-[#ebe5d9]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1280px) 320px, (min-width: 640px) 46vw, calc(min(100vw, 620px) - 32px)"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <h3 className="w-full text-left font-serif text-[24px] leading-[1.15] font-normal capitalize text-black xl:text-[28px]">
                {item.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
