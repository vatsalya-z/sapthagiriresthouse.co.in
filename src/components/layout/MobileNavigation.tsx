"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiMapPin, FiPhone, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";
import { primaryNavigation } from "@/data/navigation";
import { business } from "@/data/business";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  whatsappUrl: string;
}

export function MobileNavigation({
  isOpen,
  onClose,
  pathname,
  whatsappUrl,
}: MobileNavigationProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-border bg-ivory shadow-xl"
          >
            <div className="flex h-[74px] items-center justify-between border-b border-border px-5">
              <div onClick={onClose}>
                <BrandLogo />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex-1 overflow-y-auto px-5 py-6"
            >
              <ul className="flex flex-col divide-y divide-border/70">
                {primaryNavigation.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex min-h-[52px] items-center justify-between py-2 font-serif text-[1.45rem] font-medium transition-colors",
                          isActive
                            ? "text-forest"
                            : "text-ink hover:text-forest"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-border bg-beige/60 px-5 py-5">
              <p className="mb-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{business.address.full}</span>
              </p>
              <p className="mb-3 text-xs font-medium text-ink/80">
                Check-in: {business.checkInTime} &nbsp;|&nbsp; Check-out: {business.checkOutTime}
              </p>
              {business.phoneDisplay && (
                <a
                  href={`tel:${business.phoneDisplay.replace(/\s+/g, "")}`}
                  className="mb-4 inline-flex items-center gap-2 font-sans text-sm font-semibold text-forest transition-colors hover:text-deep-green"
                >
                  <FiPhone className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>{business.phoneDisplay}</span>
                </a>
              )}
              <LinkButton
                href={whatsappUrl}
                external
                variant="whatsapp"
                size="lg"
                className="w-full"
                onClick={onClose}
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </LinkButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
