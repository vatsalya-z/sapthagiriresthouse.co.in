"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  FiCalendar,
  FiCheckCircle,
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiRotateCcw,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineBed } from "react-icons/md";
import { business } from "@/data/business";
import { rooms } from "@/data/rooms";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const enquirySchema = z
  .object({
    fullName: z.string().trim().min(2, "Please enter your full name."),
    phone: z
      .string()
      .trim()
      .refine(
        (val) => {
          const digits = val.replace(/\D/g, "");
          return digits.length >= 10 && digits.length <= 15;
        },
        { message: "Please enter a valid 10-digit phone number." }
      ),
    email: z
      .string()
      .trim()
      .refine(
        (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        { message: "Please enter a valid email address." }
      ),
    checkIn: z.string().min(1, "Please select a check-in date."),
    checkOut: z.string().min(1, "Please select a check-out date."),
    guests: z.string().min(1, "Please select the number of guests."),
    roomPreference: z.string(),
    message: z
      .string()
      .max(600, "Message must be 600 characters or fewer."),
  })
  .refine(
    (data) => {
      if (!data.checkIn) return true;
      return data.checkIn >= getTodayISO();
    },
    {
      message: "Check-in date cannot be in the past.",
      path: ["checkIn"],
    }
  )
  .refine(
    (data) => {
      if (!data.checkIn || !data.checkOut) return true;
      return data.checkOut > data.checkIn;
    },
    {
      message: "Check-out date must be after check-in date.",
      path: ["checkOut"],
    }
  );

type EnquiryFormValues = z.infer<typeof enquirySchema>;

const guestOptions = [
  "1 Guest",
  "2 Guests",
  "3 Guests",
  "4 Guests",
  "5 – 6 Guests",
  "7+ Guests (Group)",
];

const roomOptions = rooms.map((r) => r.name);

function formatWhatsAppEnquiry(values: EnquiryFormValues): string {
  const lines = [
    `Namaste, I would like to enquire about room availability at ${business.name}, ${business.shortLocation}.`,
    "",
    `Name: ${values.fullName}`,
    `Phone: ${values.phone}`,
  ];
  if (values.email) lines.push(`Email: ${values.email}`);
  lines.push(`Check-in Date: ${values.checkIn}`);
  lines.push(`Check-out Date: ${values.checkOut}`);
  lines.push(`Number of Guests: ${values.guests}`);
  if (values.roomPreference) lines.push(`Room Preference: ${values.roomPreference}`);
  if (values.message.trim()) lines.push(`Message: ${values.message.trim()}`);
  lines.push("", "Please share current availability and booking details.");
  return lines.join("\n");
}

export function ContactEnquiryForm({ sticky = true }: { sticky?: boolean } = {}) {
  const [submittedState, setSubmittedState] = useState<{
    whatsappUrl: string;
    summary: EnquiryFormValues;
  } | null>(null);

  const todayISO = getTodayISO();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      checkIn: "",
      checkOut: "",
      guests: "",
      roomPreference: "",
      message: "",
    },
  });

  const onSubmit = (values: EnquiryFormValues) => {
    const message = formatWhatsAppEnquiry(values);
    const whatsappUrl = buildWhatsAppUrl({ message });
    // Strictly non-PII conversion metadata only (never send name/phone/email/message).
    trackEvent("enquiry_form_submit", {
      room_preference: values.roomPreference || "unspecified",
      guest_group: values.guests,
    });
    setSubmittedState({ whatsappUrl, summary: values });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setSubmittedState(null);
    reset();
  };

  const inputClasses = (hasError: boolean) =>
    `w-full rounded-lg border bg-surface py-2.5 pr-3.5 pl-10 font-sans text-[0.86rem] text-ink placeholder:text-muted/75 transition-colors focus:outline-none ${
      hasError
        ? "border-red-600/80 focus:border-red-600"
        : "border-border focus:border-gold"
    }`;

  return (
    <div
      id={sticky ? "enquiry-form" : undefined}
      className={`scroll-mt-24 rounded-2xl border border-border bg-beige/45 p-6 shadow-[0_6px_24px_rgba(37,39,32,0.04)] sm:p-7 ${
        sticky ? "lg:sticky lg:top-24" : "h-full"
      }`}
    >
      <div className="inline-flex items-center gap-3">
        <span className="h-px w-6 bg-gold" aria-hidden="true" />
        <h2 className="font-serif text-[clamp(1.65rem,2.4vw,2rem)] font-semibold leading-tight text-ink">
          Send an Enquiry
        </h2>
      </div>
      <p className="mt-1.5 font-sans text-[0.86rem] leading-relaxed text-muted">
        Fill in the details below to prepare your WhatsApp enquiry regarding
        room availability.
      </p>

      {submittedState ? (
        <div role="status" className="mt-6 space-y-5 rounded-xl border border-forest/25 bg-surface p-5">
          <div className="flex items-start gap-3">
            <FiCheckCircle
              className="mt-0.5 h-6 w-6 shrink-0 text-forest"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-serif text-[1.4rem] font-semibold leading-tight text-ink">
                Enquiry Ready for WhatsApp
              </h3>
              <p className="mt-1 font-sans text-[0.84rem] leading-relaxed text-muted">
                Your details have been prepared in a WhatsApp message. If
                WhatsApp did not open automatically, click the button below.
                (No online database stores this form.)
              </p>
            </div>
          </div>

          <dl className="space-y-1.5 border-y border-border/70 py-3.5 font-sans text-[0.82rem]">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Guest Name:</dt>
              <dd className="font-medium text-ink">{submittedState.summary.fullName}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Check-in / Check-out:</dt>
              <dd className="font-medium text-ink">
                {submittedState.summary.checkIn} → {submittedState.summary.checkOut}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Guests:</dt>
              <dd className="font-medium text-ink">{submittedState.summary.guests}</dd>
            </div>
            {submittedState.summary.roomPreference && (
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Room Preference:</dt>
                <dd className="font-medium text-ink">
                  {submittedState.summary.roomPreference}
                </dd>
              </div>
            )}
          </dl>

          <div className="flex flex-col gap-2.5">
            <a
              href={submittedState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 font-sans text-[0.9rem] font-semibold text-ivory transition-colors hover:bg-deep-green"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>Open WhatsApp Enquiry</span>
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-border bg-ivory px-4 py-2 font-sans text-[0.83rem] font-medium text-ink transition-colors hover:border-forest"
            >
              <FiRotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send Another Enquiry</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="contact-fullName"
              className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
            >
              Full Name <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <FiUser
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="contact-fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                className={inputClasses(Boolean(errors.fullName))}
                {...register("fullName")}
              />
            </div>
            {errors.fullName && (
              <p id="fullName-error" role="alert" className="mt-1 font-sans text-[0.76rem] text-red-700">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
            >
              Phone Number <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <FiPhone
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                placeholder="Enter your phone number"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={inputClasses(Boolean(errors.phone))}
                {...register("phone")}
              />
            </div>
            {errors.phone && (
              <p id="phone-error" role="alert" className="mt-1 font-sans text-[0.76rem] text-red-700">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Email Address (Optional) */}
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
            >
              Email Address
            </label>
            <div className="relative">
              <FiMail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email (optional)"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputClasses(Boolean(errors.email))}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1 font-sans text-[0.76rem] text-red-700">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Check-in / Check-out Dates */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-checkIn"
                className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
              >
                Check-in Date <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <FiCalendar
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="contact-checkIn"
                  type="date"
                  min={todayISO}
                  aria-invalid={Boolean(errors.checkIn)}
                  aria-describedby={errors.checkIn ? "checkIn-error" : undefined}
                  className={inputClasses(Boolean(errors.checkIn))}
                  {...register("checkIn")}
                />
              </div>
              {errors.checkIn && (
                <p id="checkIn-error" role="alert" className="mt-1 font-sans text-[0.76rem] text-red-700">
                  {errors.checkIn.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-checkOut"
                className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
              >
                Check-out Date <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <FiCalendar
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="contact-checkOut"
                  type="date"
                  min={todayISO}
                  aria-invalid={Boolean(errors.checkOut)}
                  aria-describedby={errors.checkOut ? "checkOut-error" : undefined}
                  className={inputClasses(Boolean(errors.checkOut))}
                  {...register("checkOut")}
                />
              </div>
              {errors.checkOut && (
                <p id="checkOut-error" role="alert" className="mt-1 font-sans text-[0.76rem] text-red-700">
                  {errors.checkOut.message}
                </p>
              )}
            </div>
          </div>

          {/* Guests & Room Preference */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-guests"
                className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
              >
                Number of Guests <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <FiUsers
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <select
                  id="contact-guests"
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={errors.guests ? "guests-error" : undefined}
                  className={inputClasses(Boolean(errors.guests))}
                  {...register("guests")}
                >
                  <option value="">Select guests</option>
                  {guestOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              {errors.guests && (
                <p id="guests-error" role="alert" className="mt-1 font-sans text-[0.76rem] text-red-700">
                  {errors.guests.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-room"
                className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
              >
                Room Preference
              </label>
              <div className="relative">
                <MdOutlineBed
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <select
                  id="contact-room"
                  className={inputClasses(false)}
                  {...register("roomPreference")}
                >
                  <option value="">Select room type</option>
                  {roomOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-sans text-[0.8rem] font-semibold text-ink"
            >
              Message
            </label>
            <div className="relative">
              <FiMessageSquare
                className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us about your requirements (optional)"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${inputClasses(Boolean(errors.message))} resize-y`}
                {...register("message")}
              />
            </div>
            {errors.message && (
              <p id="message-error" role="alert" className="mt-1 font-sans text-[0.76rem] text-red-700">
                {errors.message.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 font-sans text-[0.92rem] font-semibold text-ivory shadow-[0_4px_14px_rgba(25,55,40,0.2)] transition-colors hover:bg-deep-green"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
          </button>

          <p className="text-center font-sans text-[0.74rem] text-muted">
            Submits directly via WhatsApp click-to-chat — no data is stored on
            this website.
          </p>
        </form>
      )}
    </div>
  );
}
