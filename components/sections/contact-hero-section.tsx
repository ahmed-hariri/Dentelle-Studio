"use client";

import { useState, type FormEvent } from "react";
import { Calendar, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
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
  "h-auto w-full border border-[#151814]/[0.04] bg-[#f1ebdf] px-[16px] py-[14px] font-sans text-[16px] leading-[1.2] font-medium text-black shadow-none placeholder:text-[#151814]/48 transition-colors duration-200 focus-visible:border-[#151814]/[0.32] focus-visible:ring-0 md:text-[16px]";

const SELECT_TRIGGER_CLASS = cn(
  INPUT_BASE_CLASS,
  "cursor-pointer rounded-[140px] border-[#888888]/10 data-[size=default]:h-auto data-[placeholder]:text-[#151814]/48 [&_svg]:size-[16px] [&_svg]:text-[#151814]/64 [&_svg]:opacity-100",
);

const SELECT_CONTENT_CLASS =
  "rounded-[20px] border border-[#151814]/10 bg-[#fcfdf6] p-[6px] text-[#151814] shadow-[0_16px_40px_rgba(21,24,20,0.12)]";

const SELECT_ITEM_CLASS =
  "cursor-pointer rounded-[12px] py-[10px] pr-[36px] pl-[14px] font-sans text-[15px] font-medium text-[#151814] focus:bg-[#f1ebdf] focus:text-black";

/**
 * Dentelle Contact Page Hero & Booking Section (`/contact`):
 * Opens with a centered oversized editorial display heading ("One Step Away"),
 * followed by a 2-column layout pairing studio address, Phone, and Opening
 * Hours cream cards on the left with the appointment booking form on the right.
 */
export function ContactHeroSection() {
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
      aria-labelledby="contact-hero-heading"
      className="relative flex w-full flex-col items-center justify-start overflow-x-clip bg-[#fcfdf6] pt-[136px] pb-[60px] md:pt-[160px] md:pb-[80px] xl:py-[192px]"
    >
      <div className="flex w-full max-w-[620px] flex-col items-center justify-start gap-[60px] px-[16px] md:max-w-[990px] md:gap-[80px] md:px-[30px] xl:max-w-[1440px] xl:gap-[120px] xl:px-[32px]">
        {/* Centered Hero Heading Block */}
        <div className="flex w-full flex-col items-center justify-center gap-[24px] text-center md:gap-[34px]">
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
                Reach Us
              </span>
            </motion.div>

            <motion.h1
              id="contact-hero-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.06, ease: SECTION_EASE }}
              className="flex w-full flex-wrap items-center justify-center gap-x-[12px] text-center font-serif text-[64px] leading-[0.857] font-normal tracking-[-0.04em] capitalize text-black md:gap-x-[16px] md:text-[90px] xl:gap-x-[20px] xl:text-[140px]"
            >
              <span>One Step</span>
              <span className="italic">Away</span>
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: SECTION_EASE }}
            className="w-full max-w-[680px] text-center font-sans text-[18px] leading-[1.4] font-normal text-black xl:text-[20px]"
          >
            Reserve your appointment online or drop by our studio — whichever
            works best for you.
          </motion.p>
        </div>

        {/* 2-Column Details + Booking Form Container */}
        <div className="flex w-full flex-col items-start justify-between gap-[60px] md:flex-row md:items-start md:gap-[32px]">
          {/* Left Column: Address + Phone & Opening Hours Cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: SECTION_EASE }}
            className="flex w-full flex-col items-start justify-between gap-[30px] md:min-h-[614px] md:w-[38%] xl:w-[40%] xl:max-w-[536px]"
          >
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
            className="flex w-full flex-col items-start gap-[32px] md:w-[56%] xl:w-[55%] xl:max-w-[760px] xl:gap-[64px]"
          >
            <div className="flex w-full flex-col items-center gap-[26px]">
              {/* Row 1: Full Name + Phone */}
              <div className="flex w-full flex-col items-center gap-[16px] md:flex-row">
                <div className="flex w-full flex-1 flex-col items-start gap-[10px]">
                  <Label
                    htmlFor="contact-name"
                    className="font-sans text-[14px] leading-[1.143] font-normal text-black"
                  >
                    Full Name*
                  </Label>
                  <Input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formState.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    placeholder="Enter Your name"
                    className={cn(INPUT_BASE_CLASS, "rounded-[140px]")}
                  />
                </div>

                <div className="flex w-full flex-1 flex-col items-start gap-[10px]">
                  <Label
                    htmlFor="contact-phone"
                    className="font-sans text-[14px] leading-[1.143] font-normal text-black"
                  >
                    Phone*
                  </Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    name="phone"
                    required
                    value={formState.phone}
                    onChange={(e) =>
                      handleFieldChange(
                        "phone",
                        e.target.value.replace(/\D/g, ""),
                      )
                    }
                    placeholder="Enter Your Phone Number"
                    className={cn(INPUT_BASE_CLASS, "rounded-[140px]")}
                  />
                </div>
              </div>

              {/* Row 2: Service Select */}
              <div className="flex w-full flex-col items-start gap-[10px]">
                <Label
                  htmlFor="contact-service"
                  className="font-sans text-[14px] leading-[1.143] font-normal text-black"
                >
                  Service*
                </Label>
                <Select
                  name="service"
                  required
                  value={formState.service}
                  onValueChange={(value) => handleFieldChange("service", value)}
                >
                  <SelectTrigger
                    id="contact-service"
                    className={SELECT_TRIGGER_CLASS}
                  >
                    <SelectValue placeholder="Select Service" />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    className={SELECT_CONTENT_CLASS}
                  >
                    {SERVICE_OPTIONS.map((service) => (
                      <SelectItem
                        key={service}
                        value={service}
                        className={SELECT_ITEM_CLASS}
                      >
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Row 3: Date + Time */}
              <div className="flex w-full flex-row items-center gap-[16px]">
                <div className="flex w-1/2 flex-1 flex-col items-start gap-[10px]">
                  <Label
                    htmlFor="contact-date"
                    className="font-sans text-[14px] leading-[1.143] font-normal text-black"
                  >
                    Date*
                  </Label>
                  <div className="relative w-full">
                    <Input
                      id="contact-date"
                      type="date"
                      name="date"
                      required
                      value={formState.date}
                      onChange={(e) =>
                        handleFieldChange("date", e.target.value)
                      }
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
                </div>

                <div className="flex w-1/2 flex-1 flex-col items-start gap-[10px]">
                  <Label
                    htmlFor="contact-time"
                    className="font-sans text-[14px] leading-[1.143] font-normal text-black"
                  >
                    Time*
                  </Label>
                  <Select
                    name="time"
                    required
                    value={formState.time}
                    onValueChange={(value) => handleFieldChange("time", value)}
                  >
                    <SelectTrigger
                      id="contact-time"
                      className={SELECT_TRIGGER_CLASS}
                    >
                      <SelectValue placeholder="Select Time" />
                    </SelectTrigger>
                    <SelectContent
                      position="popper"
                      className={SELECT_CONTENT_CLASS}
                    >
                      {TIME_OPTIONS.map((time) => (
                        <SelectItem
                          key={time}
                          value={time}
                          className={SELECT_ITEM_CLASS}
                        >
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Row 4: Message Textarea */}
              <div className="flex w-full flex-col items-start gap-[10px]">
                <Label
                  htmlFor="contact-message"
                  className="font-sans text-[14px] leading-[1.143] font-normal text-black"
                >
                  Message*
                </Label>
                <Textarea
                  id="contact-message"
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
              </div>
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
      </div>
    </section>
  );
}
