"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

interface ComparisonRow {
  feature: string;
  traditional: string;
  modern: string;
  studio: string;
}

const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    feature: "Wait Times",
    traditional: "30–45 minutes",
    modern: "10–15 minutes",
    studio: "Under 5 minutes",
  },
  {
    feature: "Appointment Length",
    traditional: "Rushed, 20 min",
    modern: "Standard, 40 min",
    studio: "Unhurried, 60+ min",
  },
  {
    feature: "Language",
    traditional: "Medical jargon",
    modern: "Simplified terms",
    studio: "Plain, honest talk",
  },
  {
    feature: "Pricing",
    traditional: "Unclear until billed",
    modern: "Estimate before",
    studio: "Exact quote upfront",
  },
  {
    feature: "Comfort Options",
    traditional: "Basic chair",
    modern: "Blankets, music",
    studio: "Sedation, breaks, full control",
  },
  {
    feature: "Judgment",
    traditional: "Lectures common",
    modern: "Less frequent",
    studio: "None. Ever.",
  },
  {
    feature: "Booking",
    traditional: "Phone only",
    modern: "Online available",
    studio: "60-second online booking",
  },
  {
    feature: "Follow-Up",
    traditional: "None",
    modern: "Automated call",
    studio: "Personal check-in call",
  },
] as const;

type MobileColumnKey = "studio" | "modern" | "traditional";

const MOBILE_TABS: readonly { key: MobileColumnKey; label: string }[] = [
  { key: "studio", label: "Smile Signature" },
  { key: "modern", label: "Modern Studio" },
  { key: "traditional", label: "Traditional Clinic" },
] as const;

/**
 * Dentelle About Page "COMPARISON" / "The Differences" section:
 * Full 4-column comparison matrix on tablet/desktop highlighting our studio
 * column in warm cream (`#f1ebdf`), and an interactive tabbed 2-column view on mobile.
 */
export function ComparisonSection() {
  const [mobileColumn, setMobileColumn] = useState<MobileColumnKey>("studio");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="comparison-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-start justify-start gap-[40px] px-[16px] md:max-w-[990px] md:gap-[64px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start gap-[20px]"
        >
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
              COMPARISON
            </span>
          </div>

          <h2
            id="comparison-heading"
            className="flex w-full flex-wrap items-start gap-x-[10px] text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
          >
            <span>The</span>
            <span className="italic">Differences</span>
          </h2>
        </motion.div>

        {/* Mobile (< md): Interactive Tab Switcher + 2-Column List */}
        <div className="flex w-full flex-col gap-[20px] md:hidden">
          <div
            role="tablist"
            aria-label="Compare clinic types"
            className="flex w-full flex-wrap gap-[8px]"
          >
            {MOBILE_TABS.map((tab) => {
              const isActive = mobileColumn === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setMobileColumn(tab.key)}
                  className={cn(
                    "cursor-pointer rounded-full px-[16px] py-[8px] font-sans text-[13px] font-medium transition-colors duration-200",
                    isActive
                      ? "bg-black text-[#f5f6f3]"
                      : "bg-[#f1ebdf] text-[#151814]/72 hover:text-black",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex w-full flex-col overflow-hidden rounded-[20px] border border-[#151814]/12 bg-white">
            <div className="grid grid-cols-2 border-b border-[#151814]/12 bg-[#f1ebdf] px-[16px] py-[14px]">
              <span className="font-serif text-[20px] font-normal text-black">
                Features
              </span>
              <span className="font-serif text-[20px] font-normal text-black">
                {MOBILE_TABS.find((t) => t.key === mobileColumn)?.label}
              </span>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-2 items-center gap-[12px] border-b border-[#151814]/10 px-[16px] py-[14px] last:border-b-0"
              >
                <span className="font-serif text-[18px] leading-[1.2] font-normal text-black">
                  {row.feature}
                </span>
                <span
                  className={cn(
                    "font-sans text-[14px] leading-[1.4]",
                    mobileColumn === "studio"
                      ? "font-medium text-black"
                      : "font-normal text-[#151814]/68",
                  )}
                >
                  {row[mobileColumn]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop (md+): 4-Column Comparison Matrix */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="hidden w-full overflow-hidden rounded-[24px] border border-[#151814]/12 bg-white md:block"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#151814]/12">
                <th
                  scope="col"
                  className="w-[24%] px-[24px] py-[24px] font-serif text-[22px] leading-[1.15] font-normal text-black xl:px-[32px] xl:text-[28px]"
                >
                  Features
                </th>
                <th
                  scope="col"
                  className="w-[24%] px-[24px] py-[24px] font-serif text-[22px] leading-[1.15] font-normal text-[#151814]/64 xl:px-[32px] xl:text-[28px]"
                >
                  Traditional Clinic
                </th>
                <th
                  scope="col"
                  className="w-[24%] px-[24px] py-[24px] font-serif text-[22px] leading-[1.15] font-normal text-[#151814]/76 xl:px-[32px] xl:text-[28px]"
                >
                  Modern Dental Studio
                </th>
                <th
                  scope="col"
                  className="w-[28%] bg-[#f1ebdf] px-[24px] py-[24px] font-serif text-[22px] leading-[1.15] font-normal italic text-black xl:px-[32px] xl:text-[28px]"
                >
                  Smile Signature Studio
                </th>
              </tr>
            </thead>

            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="border-b border-[#151814]/10 last:border-b-0"
                >
                  <th
                    scope="row"
                    className="px-[24px] py-[20px] font-serif text-[20px] leading-[1.2] font-normal text-black xl:px-[32px] xl:text-[24px]"
                  >
                    {row.feature}
                  </th>
                  <td className="px-[24px] py-[20px] font-sans text-[15px] leading-[1.45] font-normal text-[#151814]/60 xl:px-[32px] xl:text-[16px]">
                    {row.traditional}
                  </td>
                  <td className="px-[24px] py-[20px] font-sans text-[15px] leading-[1.45] font-normal text-[#151814]/72 xl:px-[32px] xl:text-[16px]">
                    {row.modern}
                  </td>
                  <td className="bg-[#f1ebdf] px-[24px] py-[20px] font-sans text-[15px] leading-[1.45] font-medium text-black xl:px-[32px] xl:text-[16px]">
                    {row.studio}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
