"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function MobileWhatsAppCta() {
  const [isVisible, setIsVisible] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source: "mobile_fab" })}
      aria-label="Enquire on WhatsApp about Sapthagiri Rest House"
      className={cn(
        "fixed right-4 bottom-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 bg-forest text-ivory shadow-[0_8px_24px_rgba(25,55,40,0.28)] transition-all duration-300 hover:scale-105 hover:bg-deep-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden",
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
