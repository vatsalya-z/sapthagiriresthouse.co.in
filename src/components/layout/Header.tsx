"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { PageScrollProgress } from "@/components/ui/PageScrollProgress";
import { primaryNavigation } from "@/data/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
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
          isHome
            ? isScrolled
              ? "border-b border-border/80 bg-[#FBF9F4]/95 shadow-[0_1px_12px_rgba(37,39,32,0.05)] backdrop-blur-sm lg:border-[#D9B96B]/22 lg:bg-[#0B231A]/95 lg:shadow-[0_6px_22px_rgba(7,20,15,0.3)] lg:backdrop-blur-md"
              : "border-b border-border/60 bg-[#FBF9F4] lg:border-[#D9B96B]/16 lg:bg-[#0B231A]"
            : isScrolled
              ? "border-b border-border bg-ivory/95 shadow-[0_1px_12px_rgba(37,39,32,0.04)] backdrop-blur-sm"
              : "border-b border-border/60 bg-ivory"
        )}
      >
        <div className="container-editorial flex h-[60px] items-center justify-between gap-4 lg:h-[76px]">
          <BrandLogo desktopLight={isHome} />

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
                    "relative py-1.5 font-sans text-[0.9rem] font-medium tracking-[0.015em] transition-colors duration-200",
                    isHome
                      ? isActive
                        ? "text-[#E8C468]"
                        : "text-[#F2EFE7]/92 hover:text-[#E8C468]"
                      : isActive
                        ? "text-forest"
                        : "text-ink/85 hover:text-forest"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute right-0 bottom-0 left-0 origin-left transition-transform duration-200",
                      isHome ? "h-[2.5px] bg-[#E8C468]" : "h-[1.5px] bg-gold",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center lg:flex">
            {isHome ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "header_desktop" })
                }
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#D9B96B]/85 bg-[#0A2219]/70 px-5 py-2 font-sans text-[0.87rem] font-medium text-[#FAF8F2] transition-all duration-200 hover:border-[#F0D589] hover:bg-[#16382A]"
              >
                <FaWhatsapp className="h-4 w-4 text-[#FAF8F2]" aria-hidden="true" />
                <span>Enquire Now</span>
              </a>
            ) : (
              <LinkButton
                href={whatsappUrl}
                external
                variant="whatsapp"
                size="sm"
                className="rounded-full px-5"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "header_desktop" })
                }
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>Enquire Now</span>
              </LinkButton>
            )}
          </div>

          {/* Mobile Controls: Sleek rounded-square forest WhatsApp + white menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              onClick={() =>
                trackEvent("whatsapp_click", { source: "header_mobile" })
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#224C36] text-ivory shadow-2xs transition-colors hover:bg-deep-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-ink transition-colors hover:border-forest hover:text-forest"
            >
              <FiMenu className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
        <PageScrollProgress />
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
