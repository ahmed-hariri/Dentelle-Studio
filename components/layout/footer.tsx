"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const LINK_HOVER_SPRING = {
  type: "spring" as const,
  duration: 0.8,
  bounce: 0,
};

const TRAIL_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 60,
  mass: 1,
};

const ARROW_ICON_SRC =
  "https://framerusercontent.com/images/13b56iiicHP2xqOseaoSlXheHqE.png?width=80&height=80";

const FOOTER_LOGO_SRC =
  "https://framerusercontent.com/images/eMMGWsvLCva2DXifAktY6z5gQ0.png?width=5507&height=1849";

const TRAIL_IMAGE_SRC =
  "https://framerusercontent.com/images/GjxMZjlhvIkWkxryyEXE9PVIHBo.png?width=428&height=802";

const TRAIL_DISTANCE_THRESHOLD = 163;
const TRAIL_VISIBLE_MS = 500;
const TRAIL_CLEANUP_MS = 1600;

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

const MAIN_PRIMARY_LINKS: readonly FooterLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/service" },
  { label: "Transformation", href: "/transformation" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

const MAIN_DETAIL_LINKS: readonly FooterLinkItem[] = [
  {
    label: "Transformation Details",
    href: "/transformation/tooth-restoration",
  },
  {
    label: "Blog Details",
    href: "/journal/the-quiet-warning-what-your-teeth-say-about-health",
  },
];

const OTHER_LINKS: readonly FooterLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "404", href: "/404" },
];

const SOCIAL_LINKS: readonly FooterLinkItem[] = [
  { label: "Facebook", href: "https://facebook.com", external: true },
  { label: "Instagram", href: "https://instagram.com", external: true },
  { label: "Youtube", href: "https://youtube.com", external: true },
];

const CONTACT_LINKS: readonly FooterLinkItem[] = [
  { label: "hello@dental.com", href: "mailto:hello@dental.com", external: true },
  { label: "+1 234 567 890", href: "tel:+1234567890", external: true },
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  state: "entering" | "exiting";
}

/**
 * Dentelle footer link (`framer-lf5XG`):
 * Reveals a 20x20 arrow icon sliding in from the left on hover while
 * smoothly nudging the link text right with a spring transition.
 */
function FooterHoverLink({ label, href, external }: FooterLinkItem) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const content = (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: isHovered ? 0 : -26,
          opacity: isHovered ? 1 : 0,
        }}
        transition={prefersReducedMotion ? { duration: 0 } : LINK_HOVER_SPRING}
        className="pointer-events-none absolute top-1/2 left-0 flex h-[20px] w-[20px] -translate-y-1/2 items-center justify-center will-change-transform"
      >
        <Image
          src={ARROW_ICON_SRC}
          alt=""
          width={20}
          height={20}
          className="h-[20px] w-[20px] object-cover"
        />
      </motion.span>

      <motion.span
        initial={false}
        animate={{ x: isHovered ? 26 : 0 }}
        transition={prefersReducedMotion ? { duration: 0 } : LINK_HOVER_SPRING}
        className="inline-block pr-[26px] font-sans text-[14px] leading-[1.5] font-medium text-[#f5f6f3] will-change-transform xl:text-[16px]"
      >
        {label}
      </motion.span>
    </>
  );

  const sharedClassName =
    "relative inline-flex w-fit items-center overflow-hidden py-[1px] no-underline";

  if (external) {
    const isHttp = href.startsWith("http");
    return (
      <a
        href={href}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className={sharedClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className={sharedClassName}
    >
      {content}
    </Link>
  );
}

/**
 * Dentelle Footer (`framer-CgFeK`):
 * Full-width black editorial footer featuring 4 navigation link columns with
 * arrow-slide hover animations, the oversized brand wordmark with an
 * interactive 3D spring cursor image trail, and a bottom copyright bar.
 */
export function Footer() {
  const [trailItems, setTrailItems] = useState<TrailItem[]>([]);
  const lastSpawnPosRef = useRef<{ x: number; y: number } | null>(null);
  const nextIdRef = useRef(0);
  const timeoutsRef = useRef<number[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      for (const timerId of timeoutsRef.current) {
        window.clearTimeout(timerId);
      }
      timeoutsRef.current = [];
    };
  }, []);

  function handleLogoMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const last = lastSpawnPosRef.current;
    const distance = last ? Math.hypot(x - last.x, y - last.y) : Infinity;

    if (distance <= TRAIL_DISTANCE_THRESHOLD) return;

    lastSpawnPosRef.current = { x, y };
    const id = ++nextIdRef.current;

    setTrailItems((prev) => [
      ...prev.slice(-14),
      { id, x, y, state: "entering" },
    ]);

    const exitTimer = window.setTimeout(() => {
      setTrailItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, state: "exiting" } : item,
        ),
      );
    }, TRAIL_VISIBLE_MS);

    const removeTimer = window.setTimeout(() => {
      setTrailItems((prev) => prev.filter((item) => item.id !== id));
    }, TRAIL_CLEANUP_MS);

    timeoutsRef.current.push(exitTimer, removeTimer);
  }

  function handleLogoMouseLeave() {
    lastSpawnPosRef.current = null;
  }

  return (
    <footer className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-black py-[60px] text-[#f5f6f3] md:pt-[80px] md:pb-[32px] xl:pt-[120px] xl:pb-[32px]">
      <div className="flex w-full max-w-[620px] flex-col items-center px-[16px] md:max-w-[990px] md:px-[32px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Top Navigation Columns */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="grid w-full grid-cols-2 items-start gap-x-[24px] gap-y-[32px] md:grid-cols-4 xl:flex xl:flex-row xl:justify-between"
        >
          {/* Main Pages */}
          <div className="col-span-2 flex w-full flex-col items-start gap-[24px] md:col-span-1 xl:w-[24%]">
            <p className="w-full text-left font-sans text-[14px] leading-[1.5] font-medium text-[#f5f6f3] xl:text-[16px]">
              Main
            </p>

            <div className="grid w-full grid-cols-2 gap-x-[24px] md:flex md:flex-row md:items-start md:gap-[16px] xl:gap-[40px]">
              <nav
                aria-label="Main pages"
                className="flex flex-col items-start gap-[4px]"
              >
                {MAIN_PRIMARY_LINKS.map((item) => (
                  <FooterHoverLink key={item.label} {...item} />
                ))}
              </nav>

              <nav
                aria-label="Detail pages"
                className="flex flex-col items-start gap-[4px]"
              >
                {MAIN_DETAIL_LINKS.map((item) => (
                  <FooterHoverLink key={item.label} {...item} />
                ))}
              </nav>
            </div>
          </div>

          {/* Others */}
          <div className="flex w-full flex-col items-start gap-[24px] xl:w-auto">
            <p className="w-full text-left font-sans text-[14px] leading-[1.5] font-medium text-[#f5f6f3] xl:text-[16px]">
              Others
            </p>
            <nav
              aria-label="Other pages"
              className="flex flex-col items-start gap-[4px]"
            >
              {OTHER_LINKS.map((item) => (
                <FooterHoverLink key={item.label} {...item} />
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="flex w-full flex-col items-start gap-[24px] xl:w-auto">
            <p className="w-full text-left font-sans text-[14px] leading-[1.5] font-medium text-[#f5f6f3] xl:text-[16px]">
              Social
            </p>
            <nav
              aria-label="Social links"
              className="flex flex-col items-start gap-[4px]"
            >
              {SOCIAL_LINKS.map((item) => (
                <FooterHoverLink key={item.label} {...item} />
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex w-full flex-col items-start gap-[24px] xl:w-auto">
            <p className="w-full text-left font-sans text-[14px] leading-[1.5] font-medium text-[#f5f6f3] xl:text-[16px]">
              Contact
            </p>
            <div className="flex flex-col items-start gap-[4px]">
              {CONTACT_LINKS.map((item) => (
                <FooterHoverLink key={item.label} {...item} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Oversized Brand Wordmark + Interactive 3D Cursor Image Trail */}
        <div
          onMouseMove={handleLogoMouseMove}
          onMouseLeave={handleLogoMouseLeave}
          className="relative flex w-full items-center justify-start py-[30px] xl:py-[128px]"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="relative aspect-[3.12018] w-full select-none"
          >
            <Image
              src={FOOTER_LOGO_SRC}
              alt="Dentelle Studio"
              fill
              sizes="(min-width: 1280px) 1376px, (min-width: 768px) 926px, calc(100vw - 32px)"
              className="object-fill object-center"
            />
          </motion.div>

          {/* 3D Spring Cursor Image Trail Layer */}
          <div
            aria-hidden="true"
            style={{ perspective: "1200px" }}
            className="pointer-events-none absolute inset-0 z-[2] overflow-visible"
          >
            {trailItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  scale: 0.5,
                  rotateX: 50,
                  filter: "blur(5px)",
                }}
                animate={
                  item.state === "entering"
                    ? {
                        opacity: 1,
                        scale: 1,
                        rotateX: 0,
                        filter: "blur(0px)",
                      }
                    : {
                        opacity: 0,
                        scale: 0.5,
                        rotateX: 0,
                        filter: "blur(10px)",
                      }
                }
                transition={TRAIL_SPRING}
                style={{
                  left: item.x - 75,
                  top: item.y - 100,
                  width: 150,
                  height: 200,
                }}
                className="pointer-events-none absolute will-change-transform"
              >
                <Image
                  src={TRAIL_IMAGE_SRC}
                  alt=""
                  fill
                  sizes="150px"
                  className="object-cover object-center"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Divider & Copyrights Bar */}
        <div className="flex w-full flex-col items-start gap-[14px] md:gap-[24px]">
          <div className="h-[2px] w-full bg-[#272727]" />

          <div className="grid w-full grid-cols-2 items-center gap-[12px] md:flex md:flex-row md:justify-between">
            <p className="font-sans text-[14px] leading-[1.4] font-normal text-[#f5f6f3]">
              ©2026 All Rights Reserved.
            </p>
            <p className="font-sans text-[14px] leading-[1.4] font-normal text-[#f5f6f3]">
              Dentelle Studio
            </p>
            <p className="font-sans text-[14px] leading-[1.4] font-normal text-[#f5f6f3]">
              Built With Love
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
