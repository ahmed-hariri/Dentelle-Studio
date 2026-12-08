"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  objectPosition: string;
}

type GridEntry =
  | { kind: "member"; member: TeamMember }
  | { kind: "spacer"; id: string };

const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: "sarah-mitchell",
    name: "Dr. Sarah Mitchell",
    role: "Founder & Lead Dentist",
    image:
      "https://framerusercontent.com/images/cOf8FhDpWr1ytwoRHBKnEMj5dU.jpg?width=2528&height=1686",
    objectPosition: "50% 50%",
  },
  {
    id: "hannah-brooks",
    name: "Dr. Hannah Brooks",
    role: "Cosmetic Dental Surgeon",
    image:
      "https://framerusercontent.com/images/5a4e8MqUCkXGcU5Q1nPj5YaZZrE.jpeg?width=2528&height=1686",
    objectPosition: "81% 53%",
  },
  {
    id: "megan-sullivan",
    name: "Dr. Megan Sullivan",
    role: "Senior Implantologist",
    image:
      "https://framerusercontent.com/images/PBuPNOJuhWjZx4Ubu8YikOL5ME.jpg?width=2528&height=1686",
    objectPosition: "50% 50%",
  },
  {
    id: "lauren-bennett",
    name: "Dr. Lauren Bennett",
    role: "Specialist Orthodontist",
    image:
      "https://framerusercontent.com/images/fBNvY6NJV54QSlOGoAJWVFE2FE.jpeg?width=2528&height=1686",
    objectPosition: "83.3% 51.3%",
  },
  {
    id: "ashley-morgan",
    name: "Dr. Ashley Morgan",
    role: "Pediatric Dentist",
    image:
      "https://framerusercontent.com/images/p7dNlLjTAWtmPNNVIAE5Evbd58.jpeg?width=1264&height=843",
    objectPosition: "29.8% 54.6%",
  },
  {
    id: "rachel-foster",
    name: "Dr. Rachel Foster",
    role: "Endodontics Specialist",
    image:
      "https://framerusercontent.com/images/oQSTz1AmJ0lYq1kr7PyNP63yRVc.jpeg?width=2528&height=1686",
    objectPosition: "75.9% 52.4%",
  },
] as const;

/**
 * Editorial 4x2 desktop arrangement matching Dentelle:
 * Row 1: [Member 1, Member 2, Spacer, Member 3]
 * Row 2: [Member 4, Spacer, Member 5, Member 6]
 * Spacers collapse on tablet/mobile so cards pack cleanly.
 */
const EDITORIAL_GRID: readonly GridEntry[] = [
  { kind: "member", member: TEAM_MEMBERS[0] },
  { kind: "member", member: TEAM_MEMBERS[1] },
  { kind: "spacer", id: "spacer-row-1" },
  { kind: "member", member: TEAM_MEMBERS[2] },
  { kind: "member", member: TEAM_MEMBERS[3] },
  { kind: "spacer", id: "spacer-row-2" },
  { kind: "member", member: TEAM_MEMBERS[4] },
  { kind: "member", member: TEAM_MEMBERS[5] },
];

/**
 * Dentelle Section 7 ("Meet the Team"):
 * Warm #f1ebdf editorial showcase with a split-aligned header and an
 * asymmetric 4-column staggered doctor portrait grid on desktop that collapses
 * cleanly into a 3-column tablet / 2-column mobile grid.
 */
export function TeamSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="team-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#f1ebdf] py-[60px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-center gap-[30px] px-[16px] md:max-w-[990px] md:gap-[40px] md:px-[30px] xl:max-w-[1440px] xl:gap-[64px] xl:px-[32px]">
        {/* Header Row: Left Title Block + Right Description */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-between gap-[20px] md:flex-row md:items-end"
        >
          {/* Left: Eyebrow + Split Normal/Italic Heading */}
          <div className="flex w-full flex-col items-start justify-start gap-[20px] md:w-[58%] md:max-w-[796px]">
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
                Meet the Team
              </span>
            </div>

            <h2
              id="team-heading"
              className="flex w-full flex-col items-start text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:max-w-[363px] md:text-[42px] xl:text-[64px]"
            >
              <span>humans behind</span>
              <span className="italic">your smile.</span>
            </h2>
          </div>

          {/* Right: Editorial Subtitle */}
          <p className="w-full text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black md:max-w-[415px] xl:text-[20px]">
            Experts who actually care. Skilled hands, zero judgment. Swipe
            through to meet the faces you&apos;ll see at your visit.
          </p>
        </motion.div>

        {/* Staggered Editorial Team Grid */}
        <div className="grid w-full grid-cols-2 gap-[16px] md:grid-cols-3 md:gap-[20px] xl:grid-cols-4">
          {EDITORIAL_GRID.map((entry, idx) => {
            if (entry.kind === "spacer") {
              return (
                <div
                  key={entry.id}
                  aria-hidden="true"
                  className="hidden min-h-[458px] xl:block"
                />
              );
            }

            const { member } = entry;
            return (
              <motion.article
                key={member.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: prefersReducedMotion ? 0 : (idx % 4) * 0.06,
                  ease: SECTION_EASE,
                }}
                className="group flex w-full flex-col items-start gap-[16px]"
              >
                <div className="relative h-[240px] w-full overflow-hidden rounded-[24px] bg-[#e5dfd2] sm:h-[312px] md:h-[360px] xl:h-[420px]">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(min-width: 1280px) 329px, (min-width: 768px) 31vw, 48vw"
                    style={{ objectPosition: member.objectPosition }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex w-full flex-col items-start gap-[6px] md:gap-[8px]">
                  <h3 className="w-full text-left font-serif text-[22px] leading-[1.1] font-normal tracking-[-0.03em] text-black sm:text-[26px] md:text-[28px]">
                    {member.name}
                  </h3>
                  <p className="w-full text-left font-sans text-[14px] leading-[1.4] font-normal text-[#151814]/64 sm:text-[16px] md:text-[18px] xl:text-[20px]">
                    {member.role}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
