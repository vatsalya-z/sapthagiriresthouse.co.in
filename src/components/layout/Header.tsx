"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Menu } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { primaryNavigation } from "@/data/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isScrolled
            ? "border-b border-border bg-ivory/95 shadow-[0_1px_12px_rgba(37,39,32,0.04)] backdrop-blur-sm"
            : "border-b border-border/60 bg-ivory"
        )}
      >
        <div className="container-editorial flex h-[74px] items-center justify-between gap-4 sm:h-[80px]">
          <BrandLogo />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {primaryNavigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative py-1.5 font-sans text-[0.9rem] font-medium tracking-[0.01em] transition-colors duration-200",
                    isActive
                      ? "text-forest"
                      : "text-ink/85 hover:text-forest"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute right-0 bottom-0 left-0 h-[1.5px] bg-gold transition-transform duration-200 origin-left",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <LinkButton
              href={whatsappUrl}
              external
              variant="whatsapp"
              size="sm"
              className="px-5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire Now</span>
            </LinkButton>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LinkButton
              href={whatsappUrl}
              external
              variant="whatsapp"
              size="sm"
              className="min-h-[40px] px-3.5 text-xs sm:text-sm"
              aria-label="Enquire on WhatsApp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Enquire</span>
            </LinkButton>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface/80 text-ink transition-colors hover:border-forest hover:text-forest"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
        whatsappUrl={whatsappUrl}
      />
    </>
  );
}
