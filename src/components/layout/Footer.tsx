import Link from "next/link";
import { MapPin, Clock, MessageCircle, ExternalLink, Phone, Mail } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { business } from "@/data/business";
import { primaryNavigation, policyNavigation } from "@/data/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="border-t border-border bg-beige/60 text-ink">
      <div className="container-editorial py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 lg:pr-8">
            <BrandLogo />
            <p className="mt-4 max-w-xs font-sans text-sm leading-[1.7] text-muted">
              Comfortable accommodation in Balaji Nagar, Tirumala for pilgrims,
              families, and groups visiting Sri Venkateswara Swamy Temple.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-muted transition-colors hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Location & Contact */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
              Location &amp; Contact
            </h2>
            <ul className="mt-4 space-y-3 font-sans text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{business.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>
                  Check-in: {business.checkInTime} &nbsp;&middot;&nbsp;
                  Check-out: {business.checkOutTime}
                </span>
              </li>
              {business.phoneDisplay && (
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${business.phoneDisplay.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-forest"
                  >
                    {business.phoneDisplay}
                  </a>
                </li>
              )}
              {business.email && (
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${business.email}`}
                    className="transition-colors hover:text-forest"
                  >
                    {business.email}
                  </a>
                </li>
              )}
              <li className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-forest transition-colors hover:text-deep-green"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-forest"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
              Policies
            </h2>
            <ul className="mt-4 space-y-2.5">
              {policyNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-muted transition-colors hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-ivory/70">
        <div className="container-editorial flex flex-col items-start justify-between gap-2 pt-5 pb-20 text-xs text-muted sm:flex-row sm:items-center sm:pb-5">
          <p>
            Copyright &copy; {business.copyrightYear} {business.name}. All
            rights reserved.
          </p>
          <p>{business.shortLocation}, Andhra Pradesh 517504</p>
        </div>
      </div>
    </footer>
  );
}
