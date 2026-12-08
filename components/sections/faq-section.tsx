"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "whitening-enamel",
    question: "Does teeth whitening damage enamel?",
    answer:
      "Not when performed professionally. Our clinician-supervised whitening formulas use balanced, enamel-safe gels that lift deep stains without weakening tooth structure, paired with desensitizing minerals for comfort.",
  },
  {
    id: "whitening-vs-veneers",
    question: "How do I choose between whitening and veneers?",
    answer:
      "Professional whitening is ideal if you love your tooth shape and simply want a brighter shade. Porcelain veneers are best when you also want to refine shape, close small gaps, mask deep discoloration, or repair worn edges.",
  },
  {
    id: "clear-aligners-duration",
    question: "How long do clear aligners take?",
    answer:
      "Most patients complete clear aligner therapy in 6 to 12 months depending on alignment goals. During your digital 3D scan, we map out your exact timeline so you know what to expect from day one.",
  },
  {
    id: "baby-teeth-important",
    question: "Are baby teeth really that important?",
    answer:
      "Yes — primary teeth hold space for adult teeth, guide jaw development, and support clear speech and healthy nutrition. Protecting them early sets the foundation for a lifetime of confident oral health.",
  },
  {
    id: "prevent-cavities-child",
    question: "How do I prevent cavities in my child?",
    answer:
      "Brush twice daily with a gentle fluoride toothpaste, limit sugary snacks between meals, and schedule routine six-month checkups. Preventive sealants and gentle cleanings add an extra layer of protection.",
  },
  {
    id: "need-root-canal",
    question: "How do I know if I need a root canal?",
    answer:
      "Lingering sensitivity to hot or cold, pain when biting, swollen gums, or a darkened tooth can be early signs. Modern root canal therapy is gentle, quick, and relieves discomfort while saving your natural tooth.",
  },
  {
    id: "implants-count",
    question: "How many teeth can I replace with implants?",
    answer:
      "Dental implants can replace anything from a single missing tooth to several teeth or a full arch. We tailor every restoration plan to your bone health, bite, and natural aesthetics.",
  },
] as const;

const CTA_THUMBNAIL =
  "https://framerusercontent.com/images/cOf8FhDpWr1ytwoRHBKnEMj5dU.jpg?width=2528&height=1686";

/**
 * Dentelle Section 11 ("Question & Answer"):
 * 2-column layout pairing a left-aligned header and bottom "Need Care?" CTA
 * card alongside a 7-item hairline-divided accordion with animated +/- icons.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  function handleToggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:py-[80px] xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-start justify-between gap-[36px] px-[16px] md:max-w-[990px] md:flex-row md:items-stretch md:gap-[40px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Left Column: Header + Desktop Bottom "Need Care?" CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-between gap-[40px] md:w-[33%] md:max-w-[448px]"
        >
          {/* Title Block */}
          <div className="flex w-full flex-col items-start gap-[16px] md:gap-[20px]">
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
                Question &amp; Answer
              </span>
            </div>

            <h2
              id="faq-heading"
              className="flex w-full flex-col items-start text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
            >
              <span>Frequently Asked</span>
              <span className="italic">Questions</span>
            </h2>
          </div>

          {/* Need Care? Mini CTA Block (md+) */}
          <div className="hidden w-full flex-col items-start gap-[20px] md:flex">
            <div className="relative h-[80px] w-[80px] overflow-hidden rounded-[8px] bg-[#ebe5d9]">
              <Image
                src={CTA_THUMBNAIL}
                alt="Dr. Sarah Mitchell"
                fill
                sizes="80px"
                className="object-cover object-center"
              />
            </div>

            <div className="flex w-full flex-col items-start gap-[4px]">
              <p className="font-serif text-[28px] leading-[1.1] font-normal text-black">
                Need Care?
              </p>
              <p className="w-full max-w-[320px] text-left font-sans text-[18px] leading-[1.4] font-normal text-[#151814]/64 xl:text-[20px]">
                Book an appointment to prioritize your health today.
              </p>
            </div>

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
                    Get in Touch
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium capitalize text-[#f5f6f3] xl:text-[16px]"
                  >
                    Get in Touch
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
        </motion.div>

        {/* Right Column: 7-Item Interactive Accordion */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
          className="flex w-full flex-col gap-[24px] md:w-[58%] md:gap-[32px]"
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="flex w-full flex-col border-b border-[#151814]/16 pb-[24px] md:pb-[32px]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-[20px] text-left"
                >
                  <span className="font-serif text-[22px] leading-[1.15] font-normal text-black transition-opacity duration-200 group-hover:opacity-75 md:text-[26px] xl:text-[32px]">
                    {item.question}
                  </span>

                  {/* Animated + / - Indicator */}
                  <span
                    aria-hidden="true"
                    className="relative flex h-[24px] w-[24px] shrink-0 items-center justify-center"
                  >
                    <span className="absolute h-[2px] w-[14px] bg-black" />
                    <motion.span
                      initial={false}
                      animate={{
                        rotate: isOpen ? 0 : 90,
                        opacity: isOpen ? 0 : 1,
                      }}
                      transition={{ duration: 0.25, ease: SECTION_EASE }}
                      className="absolute h-[2px] w-[14px] bg-black"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.35, ease: SECTION_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-[16px] pr-[36px] text-left font-sans text-[16px] leading-[1.55] font-normal text-[#151814]/68 xl:text-[18px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
