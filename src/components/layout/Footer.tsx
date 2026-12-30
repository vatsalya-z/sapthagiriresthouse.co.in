import Link from "next/link";
import {
  FiClock,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { FaGoogle, FaMapMarkedAlt, FaWhatsapp } from "react-icons/fa";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { business } from "@/data/business";
import { primaryNavigation, policyNavigation } from "@/data/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const guideLinks = [
  { label: "Group Accommodation", href: "/tirumala-group-accommodation" },
  { label: "Balaji Nagar Stay Guide", href: "/stay-in-balaji-nagar-tirumala" },
  { label: "Tirumala Travel Blog", href: "/blog" },
];

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();

  const verifiedPlatforms = [
    ...(business.phoneDisplay
      ? [
          {
            label: `Call Sapthagiri Rest House at ${business.phoneDisplay}`,
            title: `Call ${business.phoneDisplay}`,
            href: `tel:${business.phoneDisplay.replace(/\s+/g, "")}`,
            icon: FiPhone,
            bgClass: "bg-forest text-ivory hover:bg-deep-green",
            external: false,
          },
        ]
      : []),
    {
      label: "Enquire with Sapthagiri Rest House on WhatsApp",
      title: "WhatsApp Enquiry",
      href: whatsappUrl,
      icon: FaWhatsapp,
      bgClass: "bg-[#25D366] text-white hover:bg-[#1fb85a]",
      external: true,
    },
    {
      label: "View Sapthagiri Rest House Google Business Profile & Reviews",
      title: "Google Business Profile",
      href: business.googleReviewsUrl,
      icon: FaGoogle,
      bgClass: "bg-[#4285F4] text-white hover:bg-[#3367d6]",
      external: true,
    },
    {
      label: "Open Sapthagiri Rest House on Google Maps",
      title: "Google Maps",
      href: business.googleMapsUrl,
      icon: FaMapMarkedAlt,
      bgClass: "bg-[#34A853] text-white hover:bg-[#2a8a43]",
      external: true,
    },
  ];

  return (
    <footer className="border-t border-border bg-beige/60 text-ink">
      <div className="container-editorial py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Verified Platform Links */}
          <div className="lg:col-span-4 lg:pr-6">
            <BrandLogo />
            <p className="mt-4 max-w-xs font-sans text-sm leading-[1.7] text-muted">
              Comfortable accommodation in Balaji Nagar, Tirumala for pilgrims,
              families, and groups visiting Sri Venkateswara Swamy Temple.
            </p>

            {/* Verified Connect & Reviews icon buttons (zero placeholder social accounts) */}
            <div className="mt-5">
              <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Connect &amp; Reviews
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {verifiedPlatforms.map((platform) => {
                  const Icon = platform.icon;
                  return (
                    <a
                      key={platform.title}
                      href={platform.href}
                      {...(platform.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      aria-label={platform.label}
                      title={platform.title}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${platform.bgClass}`}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <p className="font-serif text-lg font-semibold tracking-tight text-ink">
              Quick Links
            </p>
            <ul className="mt-3.5 space-y-1">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center py-1 font-sans text-sm text-muted transition-colors hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Location & Contact */}
          <div className="lg:col-span-4">
            <p className="font-serif text-lg font-semibold tracking-tight text-ink">
              Location &amp; Contact
            </p>
            <ul className="mt-4 space-y-3 font-sans text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <FiMapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{business.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FiClock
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
                  <FiPhone
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${business.phoneDisplay.replace(/\s+/g, "")}`}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-forest"
                  >
                    {business.phoneDisplay}
                  </a>
                </li>
              )}
              {business.email && (
                <li className="flex items-center gap-2.5">
                  <FiMail
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${business.email}`}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-forest"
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
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-forest transition-colors hover:text-deep-green"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-muted transition-colors hover:text-forest"
                >
                  <span>Google Maps</span>
                  <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Guides & Policies */}
          <div className="lg:col-span-2">
            <p className="font-serif text-lg font-semibold tracking-tight text-ink">
              Stay Guides
            </p>
            <ul className="mt-3.5 space-y-1">
              {guideLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center py-1 font-sans text-sm text-muted transition-colors hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-serif text-lg font-semibold tracking-tight text-ink">
              Policies
            </p>
            <ul className="mt-2.5 space-y-1">
              {policyNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center py-1 font-sans text-sm text-muted transition-colors hover:text-forest"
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
        <div className="container-editorial flex flex-col items-start justify-between gap-2 pt-5 pb-24 text-xs text-muted sm:flex-row sm:items-center md:pb-5">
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
