"use client";

import Link from "next/link";
import { FiCalendar, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

/**
 * Desktop/tablet: Floating circular Call & WhatsApp CTAs on bottom-right.
 * Mobile (<768px): Bottom sticky 3-action bar (Call | WhatsApp | Book Now).
 * Uses z-40 so z-50 modals, gallery lightbox, and mobile drawer always sit above.
 */
export function MobileWhatsAppCta() {
  const whatsappUrl = buildWhatsAppUrl();
  const phoneHref = `tel:${business.phoneDisplay.replace(/\s+/g, "")}`;

  return (
    <>
      {/* Desktop / Tablet: Floating Circular Call & WhatsApp CTAs */}
      <div
        aria-label="Quick contact actions"
        className="fixed right-6 bottom-6 z-40 hidden flex-col items-end gap-3 md:flex"
      >
        {/* Circular Call CTA */}
        {business.phoneDisplay && (
          <a
            href={phoneHref}
            onClick={() => trackEvent("phone_click", { source: "floating_fab" })}
            aria-label={`Call Sapthagiri Rest House at ${business.phoneDisplay}`}
            className="group relative inline-flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#D9B96B]/65 bg-forest text-ivory shadow-[0_8px_24px_rgba(25,55,40,0.28)] transition-all duration-200 hover:scale-105 hover:bg-deep-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1.5 font-sans text-xs font-medium text-ink opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block">
              Call {business.phoneDisplay}
            </span>
            <FiPhone className="h-[22px] w-[22px]" aria-hidden="true" />
          </a>
        )}

        {/* Circular WhatsApp CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "floating_fab" })}
          aria-label="Enquire on WhatsApp about Sapthagiri Rest House"
          className="group relative inline-flex h-[54px] w-[54px] items-center justify-center rounded-full border border-white/25 bg-[#25D366] text-white shadow-[0_8px_26px_rgba(37,211,102,0.36)] transition-all duration-200 hover:scale-105 hover:bg-[#1fb85a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 motion-safe:animate-ping motion-reduce:hidden"
          />
          <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1.5 font-sans text-xs font-medium text-ink opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block">
            WhatsApp Enquiry
          </span>
          <FaWhatsapp className="relative h-[26px] w-[26px]" aria-hidden="true" />
        </a>
      </div>

      {/* Mobile: Sticky Bottom Bar (Call | WhatsApp | Book Now) */}
      <nav
        aria-label="Mobile quick booking bar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-ivory/96 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-6px_22px_rgba(25,55,40,0.12)] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-3 gap-2">
          {/* 1. Call */}
          <a
            href={phoneHref}
            onClick={() =>
              trackEvent("phone_click", { source: "mobile_sticky_bar" })
            }
            aria-label={`Call Sapthagiri Rest House at ${business.phoneDisplay}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-forest/30 bg-surface px-2 font-sans text-[0.78rem] font-semibold text-forest transition-colors active:bg-beige focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <FiPhone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>

          {/* 2. WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "mobile_sticky_bar" })
            }
            aria-label="Enquire on WhatsApp about Sapthagiri Rest House"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#25D366] px-2 font-sans text-[0.78rem] font-semibold text-white transition-colors active:bg-[#1fb85a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          {/* 3. Book Now */}
          <Link
            href="/contact#enquiry-form"
            aria-label="Book now via enquiry form"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D9B96B]/60 bg-forest px-2 font-sans text-[0.78rem] font-semibold text-ivory transition-colors active:bg-deep-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <FiCalendar className="h-4 w-4 shrink-0 text-[#E8C468]" aria-hidden="true" />
            <span>Book Now</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
