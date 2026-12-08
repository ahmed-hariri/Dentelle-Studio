"use client";

import { useState, type FormEvent } from "react";
import { Calendar, Check, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

const ROLL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

const SERVICE_OPTIONS = [
  "Cosmetic Artistry",
  "Teeth Whitening",
  "Dental Implants",
  "Aligners & Braces",
  "Oral Surgery",
] as const;

const TIME_OPTIONS = [
  "8:30 am - 5:00 pm",
  "8:30 am - 2:00 pm",
] as const;

interface BookingFormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

const INITIAL_FORM_STATE: BookingFormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

const INPUT_BASE_CLASS =
  "w-full border border-[#151814]/[0.04] bg-[#f1ebdf] px-[16px] py-[14px] font-sans text-[16px] leading-[1.2] font-medium text-black placeholder:text-[#151814]/48 transition-colors duration-200 focus:border-[#151814]/[0.32] focus:outline-none";

/**
 * Dentelle Section 13 ("Reach Us"):
 * 2-column appointment booking section pairing studio contact details,
 * phone and opening-hours cream cards on the left with a pill-styled
 * booking form and rolling-text submit CTA on the right.
 */
export function ReachUsSection() {
  const [formState, setFormState] =
    useState<BookingFormState>(INITIAL_FORM_STATE);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitHovered, setIsSubmitHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  function handleFieldChange(field: keyof BookingFormState, value: string) {
    if (isSubmitted) {
      setIsSubmitted(false);
    }
    setFormState((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
    setFormState(INITIAL_FORM_STATE);
  }

  return (
    <section
      id="contact"
      aria-labelledby="reach-us-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] py-[60px] md:pt-[80px] md:pb-0 xl:py-[120px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-start justify-between gap-[48px] px-[16px] md:max-w-[990px] md:flex-row md:items-start md:gap-[32px] md:px-[30px] xl:max-w-[1440px] xl:px-[32px]">
        {/* Left Column: Title Block, Address & Contact Info Cards */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start justify-between gap-[24px] md:min-h-[614px] md:w-[39%] md:max-w-[536px]"
        >
          {/* Title Block */}
          <div className="flex w-full flex-col items-start gap-[16px] md:gap-[24px]">
            <div className="flex w-full flex-col items-start gap-[12px] md:gap-[24px]">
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
                  Reach Us
                </span>
              </div>

              <h2
                id="reach-us-heading"
                className="flex w-full flex-wrap items-start gap-x-[8px] text-left font-serif text-[36px] leading-none font-normal capitalize text-black md:text-[42px] xl:text-[64px]"
              >
                <span>One Step</span>
                <span className="italic">Away.</span>
              </h2>
            </div>

            <p className="w-full max-w-[354px] text-left font-sans text-[18px] leading-[1.4] font-normal text-[#151814]/64 xl:text-[20px]">
              Reserve your appointment online or drop by our studio — whichever
              works best for you.
            </p>
          </div>

          {/* Studio Address */}
          <div className="w-full max-w-[340px]">
            <a
              href="https://google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-left font-serif text-[28px] leading-[1.2] font-normal text-black no-underline transition-opacity duration-200 hover:opacity-70"
            >
              Suite 9 Marsh Street Bristol, BS 55A United Kingdom
            </a>
          </div>

          {/* Phone & Opening Hours Widgets */}
          <div className="flex w-full flex-col items-stretch justify-between gap-[16px] xl:flex-row xl:gap-[8px]">
            {/* Phone Widget */}
            <div className="flex w-full flex-col items-start justify-start gap-[12px] rounded-[16px] bg-[#f1ebdf] p-[20px] xl:w-[49%] xl:justify-between">
              <p className="w-full text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black xl:text-[20px]">
                Phone
              </p>
              <a
                href="tel:+1234568890"
                className="w-full text-left font-sans text-[14px] leading-[1.5] font-medium whitespace-nowrap text-black no-underline transition-opacity duration-200 hover:opacity-70 xl:text-[16px]"
              >
                +1 234 568 890
              </a>
            </div>

            {/* Opening Hours Widget */}
            <div className="flex w-full flex-col items-start justify-start gap-[16px] rounded-[16px] bg-[#f1ebdf] p-[20px] xl:aspect-[1.89643] xl:w-[50%] xl:gap-[20px]">
              <p className="w-full text-left font-sans text-[16px] leading-[1.4] font-medium tracking-[-0.03em] text-black xl:text-[20px]">
                Opening Hours
              </p>

              <div className="flex w-full flex-col gap-[8px] xl:gap-[6px]">
                <div className="flex w-full flex-row items-baseline justify-between gap-[16px] xl:justify-start xl:gap-[24px]">
                  <span className="shrink-0 font-sans text-[14px] leading-[1.5] font-medium text-black xl:w-[52px] xl:text-[16px]">
                    Mo-Th
                  </span>
                  <span className="font-sans text-[14px] leading-[1.5625] font-normal whitespace-nowrap text-black xl:text-[16px]">
                    8:30 am - 5:00 pm
                  </span>
                </div>

                <div className="flex w-full flex-row items-baseline justify-between gap-[16px] xl:justify-start xl:gap-[24px]">
                  <span className="shrink-0 font-sans text-[14px] leading-[1.5] font-medium text-black xl:w-[52px] xl:text-[16px]">
                    Friday
                  </span>
                  <span className="font-sans text-[14px] leading-[1.5625] font-normal whitespace-nowrap text-black xl:text-[16px]">
                    8:30 am - 2:00 pm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Booking Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
          className="flex w-full flex-col items-start gap-[32px] md:w-[55%] md:max-w-[760px] xl:gap-[64px]"
        >
          <div className="flex w-full flex-col items-center gap-[26px]">
            {/* Row 1: Full Name + Phone */}
            <div className="flex w-full flex-col items-center gap-[16px] md:flex-row">
              <label className="flex w-full flex-1 flex-col items-start gap-[10px]">
                <span className="font-sans text-[14px] leading-[1.143] font-normal text-black">
                  Full Name*
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={formState.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  placeholder="Enter Your name"
                  className={cn(INPUT_BASE_CLASS, "rounded-[140px]")}
                />
              </label>

              <label className="flex w-full flex-1 flex-col items-start gap-[10px]">
                <span className="font-sans text-[14px] leading-[1.143] font-normal text-black">
                  Phone*
                </span>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formState.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  placeholder="Enter Your Phone Number"
                  className={cn(INPUT_BASE_CLASS, "rounded-[140px]")}
                />
              </label>
            </div>

            {/* Row 2: Service Select */}
            <label className="flex w-full flex-col items-start gap-[10px]">
              <span className="font-sans text-[14px] leading-[1.143] font-normal text-black">
                Service*
              </span>
              <div className="relative w-full">
                <select
                  name="service"
                  required
                  value={formState.service}
                  onChange={(e) => handleFieldChange("service", e.target.value)}
                  className={cn(
                    INPUT_BASE_CLASS,
                    "cursor-pointer appearance-none rounded-[140px] border-[#888888]/10 pr-[44px]",
                    formState.service === ""
                      ? "text-[#151814]/48"
                      : "text-black",
                  )}
                >
                  <option value="" disabled>
                    Select Service
                  </option>
                  {SERVICE_OPTIONS.map((service) => (
                    <option
                      key={service}
                      value={service}
                      className="text-black"
                    >
                      {service}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-[18px] h-[16px] w-[16px] -translate-y-1/2 text-[#151814]/64"
                />
              </div>
            </label>

            {/* Row 3: Date + Time */}
            <div className="flex w-full flex-row items-center gap-[16px]">
              <label className="flex w-1/2 flex-1 flex-col items-start gap-[10px]">
                <span className="font-sans text-[14px] leading-[1.143] font-normal text-black">
                  Date*
                </span>
                <div className="relative w-full">
                  <input
                    type="date"
                    name="date"
                    required
                    value={formState.date}
                    onChange={(e) => handleFieldChange("date", e.target.value)}
                    className={cn(
                      INPUT_BASE_CLASS,
                      "rounded-[140px] pr-[40px] [&::-webkit-calendar-picker-indicator]:opacity-0",
                      formState.date === ""
                        ? "text-[#151814]/48"
                        : "text-black",
                    )}
                  />
                  <Calendar
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-[16px] h-[15px] w-[15px] -translate-y-1/2 text-[#151814]/64"
                  />
                </div>
              </label>

              <label className="flex w-1/2 flex-1 flex-col items-start gap-[10px]">
                <span className="font-sans text-[14px] leading-[1.143] font-normal text-black">
                  Time*
                </span>
                <div className="relative w-full">
                  <select
                    name="time"
                    required
                    value={formState.time}
                    onChange={(e) => handleFieldChange("time", e.target.value)}
                    className={cn(
                      INPUT_BASE_CLASS,
                      "cursor-pointer appearance-none rounded-[140px] border-[#888888]/10 pr-[40px]",
                      formState.time === ""
                        ? "text-[#151814]/48"
                        : "text-black",
                    )}
                  >
                    <option value="" disabled>
                      Select Time
                    </option>
                    {TIME_OPTIONS.map((time) => (
                      <option key={time} value={time} className="text-black">
                        {time}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-[16px] h-[16px] w-[16px] -translate-y-1/2 text-[#151814]/64"
                  />
                </div>
              </label>
            </div>

            {/* Row 4: Message Textarea */}
            <label className="flex w-full flex-col items-start gap-[10px]">
              <span className="font-sans text-[14px] leading-[1.143] font-normal text-black">
                Message*
              </span>
              <textarea
                name="message"
                required
                rows={6}
                value={formState.message}
                onChange={(e) => handleFieldChange("message", e.target.value)}
                placeholder="Your Message"
                className={cn(
                  INPUT_BASE_CLASS,
                  "min-h-[174px] resize-y rounded-[12px]",
                )}
              />
            </label>
          </div>

          {/* Submit CTA + Confirmation Feedback */}
          <div className="flex w-full flex-col gap-[12px]">
            <button
              type="submit"
              onMouseEnter={() => setIsSubmitHovered(true)}
              onMouseLeave={() => setIsSubmitHovered(false)}
              className="flex w-full cursor-pointer items-center justify-center gap-[8px] overflow-hidden rounded-[100px] bg-black px-[20px] py-[12px] text-[#f5f6f3]"
            >
              <span className="block h-[24px] overflow-hidden">
                <motion.span
                  animate={{ y: isSubmitHovered ? -24 : 0 }}
                  transition={ROLL_SPRING}
                  className="flex flex-col items-center will-change-transform"
                >
                  <span className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium text-[#f5f6f3] xl:text-[16px]">
                    Confirm Booking
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[24px] whitespace-nowrap font-sans text-[14px] leading-[24px] font-medium text-[#f5f6f3] xl:text-[16px]"
                  >
                    Confirm Booking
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
                    width: isSubmitHovered ? 5 : 8,
                    height: isSubmitHovered ? 5 : 8,
                    borderWidth: isSubmitHovered ? 2.5 : 1,
                    backgroundColor: isSubmitHovered
                      ? "rgba(245, 246, 243, 1)"
                      : "rgba(245, 246, 243, 0)",
                  }}
                  transition={ROLL_SPRING}
                  className="block rounded-full border-solid border-[#f5f6f3]"
                />
              </span>
            </button>

            {isSubmitted && (
              <p
                role="status"
                aria-live="polite"
                className="flex items-center justify-center gap-[8px] rounded-[12px] bg-[#f1ebdf] px-[16px] py-[12px] font-sans text-[14px] font-medium text-[#151814]"
              >
                <Check className="h-[16px] w-[16px] shrink-0 text-black" />
                <span>
                  Thank you — your appointment request has been received. We
                  will contact you shortly to confirm.
                </span>
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
