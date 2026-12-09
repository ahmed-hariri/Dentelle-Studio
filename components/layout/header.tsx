"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const MAIN_PAGES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/service" },
  { label: "Transformation", href: "/transformation" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

const DETAILS_PAGES = [
  { label: "Transformation Details", href: "/transformation" },
  {
    label: "Blog Details",
    href: "/journal/the-quiet-warning-what-your-teeth-say-about-health",
  },
] as const;

const OPENING_HOURS = [
  { days: "Mo-Th", hours: "8:30 am - 5:00 pm" },
  { days: "Friday", hours: "8:30 am - 2:00 pm" },
] as const;

const MENU_SPRING = {
  type: "spring" as const,
  stiffness: 190,
  damping: 26,
  mass: 0.85,
};

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

interface RollingPillLinkProps {
  href: string;
  label: string;
  className?: string;
  textClassName?: string;
  onClick?: () => void;
}

/**
 * Pill link with a spring-animated vertical roll-up text effect on hover.
 */
function RollingPillLink({
  href,
  label,
  className,
  textClassName,
  onClick,
}: RollingPillLinkProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "flex items-center justify-center overflow-hidden rounded-[830px] px-[20px] py-[10px] no-underline",
        className,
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
              "block h-[24px] font-sans text-[14px] leading-[24px] font-medium capitalize xl:text-[16px]",
              textClassName,
            )}
          >
            {label}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "block h-[24px] font-sans text-[14px] leading-[24px] font-medium capitalize xl:text-[16px]",
              textClassName,
            )}
          >
            {label}
          </span>
        </motion.span>
      </span>
    </Link>
  );
}

interface HeaderProps {
  /**
   * "light" for dark/photo hero backgrounds (white text & light CTA);
   * "dark" for light cream backgrounds like /contact (black text & dark CTA).
   */
  theme?: "light" | "dark";
}

/**
 * Floating pill header bar modeled after the Dentelle Oral Clinic layout,
 * featuring the brand wordmark, glassmorphic Menu toggle (+ to —), Contact CTA,
 * and a smooth Framer-animated expandable mega-menu drawer.
 */
export function Header({ theme = "light" }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isDarkTheme = theme === "dark";

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <header
      ref={headerRef}
      className="pointer-events-none absolute top-[16px] left-1/2 z-50 flex w-full -translate-x-1/2 flex-col items-center gap-[12px] md:top-[32px]"
    >
      {/* Top Bar */}
      <div className="pointer-events-auto flex w-full max-w-[1440px] items-center justify-between px-[16px] md:px-[30px] xl:px-[32px]">
        {/* Brand Logo */}
        <Link
          href="/"
          aria-label="Smile Signature Home"
          className={cn(
            "flex shrink-0 items-start no-underline transition-opacity hover:opacity-85",
            isDarkTheme ? "text-black" : "text-[#f5f6f3]",
          )}
          onClick={() => setIsOpen(false)}
        >
          <span className="font-sans text-[19px] leading-none font-medium tracking-[-0.03em] md:text-[23px]">
            Smile Signature
          </span>
          <span
            aria-hidden="true"
            className="ml-[2px] -mt-[1px] font-sans text-[10px] leading-none font-medium opacity-90 md:text-[11px]"
          >
            ®
          </span>
        </Link>

        {/* Right Button Group */}
        <div className="flex shrink-0 items-center gap-[12px]">
          {/* Glassmorphic Menu Pill (+ when closed, — when open) */}
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="site-mega-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((prev) => !prev)}
            className={cn(
              "flex cursor-pointer items-center justify-center gap-[4px] rounded-[520px] px-[20px] py-[10px] backdrop-blur-[16px] transition-colors duration-300",
              isDarkTheme
                ? "bg-black/15 hover:bg-black/20"
                : "bg-white/20 hover:bg-white/25",
            )}
          >
            <span
              aria-hidden="true"
              className="relative flex h-[24px] w-[24px] shrink-0 items-center justify-center"
            >
              <motion.span
                initial={false}
                animate={{ rotate: isOpen ? 0 : 90 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className={cn(
                  "absolute top-1/2 left-1/2 h-[2px] w-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full",
                  isDarkTheme ? "bg-black" : "bg-white",
                )}
              />
              <span
                className={cn(
                  "absolute top-1/2 left-1/2 h-[2px] w-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full",
                  isDarkTheme ? "bg-black" : "bg-white",
                )}
              />
            </span>
            <span
              className={cn(
                "font-mono text-[16px] leading-[1.5] font-medium capitalize",
                isDarkTheme ? "text-black" : "text-[#f5f6f3]",
              )}
            >
              Menu
            </span>
          </button>

          {/* Contact Pill with Spring Roll-Up Hover (desktop only) */}
          <RollingPillLink
            href="/contact"
            label="Contact"
            onClick={() => setIsOpen(false)}
            className={cn(
              "hidden transition-colors duration-300 lg:flex",
              isDarkTheme
                ? "bg-black text-[#f5f6f3] hover:bg-[#151814]"
                : "bg-[#f5f6f3] text-black hover:bg-white",
            )}
            textClassName={isDarkTheme ? "text-[#f5f6f3]" : "text-black"}
          />
        </div>
      </div>

      {/* Expandable Mega-Menu Drawer: always-mounted Framer Motion spring for zero mount hitch */}
      <motion.div
        id="site-mega-menu"
        aria-hidden={!isOpen}
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
          y: isOpen ? 0 : -10,
        }}
        transition={MENU_SPRING}
        className={cn(
          "w-full max-w-[1440px] overflow-hidden px-[16px] will-change-[height,opacity,transform] md:px-[30px] xl:px-[32px]",
          isOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <motion.div
          initial={false}
          animate={{
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : -8,
          }}
          transition={MENU_SPRING}
          className="grid w-full grid-cols-2 items-start gap-x-6 gap-y-8 rounded-[20px] bg-white p-[24px] pb-[40px] text-black shadow-[0_24px_60px_rgba(0,0,0,0.16)] md:p-[32px] lg:flex lg:flex-row lg:justify-between lg:gap-8"
        >
              {/* Column 1: Main Pages */}
              <nav
                aria-label="Main pages"
                className="flex w-full flex-col items-start gap-[20px] lg:w-[14%] lg:gap-[24px]"
              >
                <p className="font-sans text-[14px] leading-[1.43] tracking-[-0.03em] capitalize text-[#151814]/64 xl:text-[16px] xl:tracking-[0.03em]">
                  Main Pages
                </p>
                <ul className="flex flex-col items-start gap-[14px] lg:gap-[20px]">
                  {MAIN_PAGES.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="font-serif text-[24px] leading-[1.125] font-normal text-black no-underline transition-colors duration-200 hover:text-[#151814]/64 md:text-[26px] xl:text-[32px]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Right column on mobile/small tablet: Details Pages + Location stacked; separate columns on lg+ */}
              <div className="flex w-full flex-col items-start gap-8 lg:contents">
                {/* Column 2: Details Pages */}
                <nav
                  aria-label="Details pages"
                  className="flex w-full flex-col items-start gap-[20px] lg:w-[16%] lg:gap-[24px]"
                >
                  <p className="font-sans text-[14px] leading-[1.43] tracking-[-0.03em] capitalize text-[#151814]/64 xl:text-[16px] xl:tracking-[0.03em]">
                    Details Pages
                  </p>
                  <ul className="flex flex-col items-start gap-[14px] lg:gap-[20px]">
                    {DETAILS_PAGES.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="font-serif text-[24px] leading-[1.125] font-normal text-black no-underline transition-colors duration-200 hover:text-[#151814]/64 md:text-[26px] xl:text-[32px]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Column 3: Location & Hours */}
                <div className="flex w-full flex-col items-start gap-[20px] lg:w-[29%] lg:gap-[24px]">
                  <p className="font-sans text-[14px] leading-[1.43] tracking-[-0.03em] capitalize text-[#151814]/64 xl:text-[16px] xl:tracking-[0.03em]">
                    Location
                  </p>
                  <div className="flex flex-col items-start gap-[20px] lg:gap-[24px]">
                    <a
                      href="https://google.com/maps"
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-[24px] leading-[1.125] font-normal text-black no-underline transition-colors duration-200 hover:text-[#151814]/64 md:text-[26px] xl:text-[32px]"
                    >
                      Suite 9 Marsh Street Bristol, BS 55A
                      <br />
                      United Kingdom
                    </a>

                    <div className="flex flex-col items-start gap-[4px] lg:flex-row lg:items-center lg:gap-[32px]">
                      <div className="flex gap-2 lg:flex-col lg:gap-[4px]">
                        {OPENING_HOURS.map((row) => (
                          <p
                            key={row.days}
                            className="font-sans text-[14px] leading-[1.5] font-medium text-[#151814]/64 xl:text-[16px]"
                          >
                            {row.days}
                          </p>
                        ))}
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        {OPENING_HOURS.map((row) => (
                          <p
                            key={row.days}
                            className="font-sans text-[14px] leading-[1.5] font-medium text-[#151814]/64 xl:text-[16px]"
                          >
                            {row.hours}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 4: Appointment Card (desktop only) */}
              <div className="relative hidden min-h-[300px] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-[#ebe5d9] p-[16px] lg:flex lg:h-[420px] lg:w-[32%]">
                <Image
                  src="https://framerusercontent.com/images/UXeKwI1OCwhS6T23dRo8sB1vZZo.png?width=1672&height=941"
                  alt="Smiling patient"
                  fill
                  sizes="(min-width: 1200px) 32vw, 100vw"
                  className="object-cover object-top"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(235,229,217,0)_44.8%,rgb(235,229,217)_79.8%)]"
                />
                <div className="relative z-10 flex flex-col items-start gap-[16px]">
                  <div className="flex flex-col gap-[4px]">
                    <p className="font-serif text-[32px] leading-[36px] tracking-[-0.04em] capitalize text-black">
                      One Step <span className="italic">Away</span>
                    </p>
                    <p className="font-sans text-[14px] leading-[1.43] tracking-[-0.02em] text-black xl:text-[15px]">
                      Reserve Your Appointment Online Or Drop By Our Studio —
                      Whichever Works Best For You.
                    </p>
                  </div>
                  <RollingPillLink
                    href="/contact"
                    label="Book An Appointment"
                    onClick={() => setIsOpen(false)}
                    className="bg-black text-[#f5f6f3]"
                    textClassName="text-[#f5f6f3]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
    </header>
  );
}
