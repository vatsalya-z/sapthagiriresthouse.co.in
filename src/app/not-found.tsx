import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft, FiCompass, FiHome } from "react-icons/fi";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: `The requested page could not be found on ${business.name}.`,
  robots: { index: false, follow: false },
};

const helpfulLinks = [
  { label: "Home", href: "/" },
  { label: "Our Rooms", href: "/rooms" },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Travel Guides", href: "/blog" },
  { label: "Contact & Enquiry", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="container-editorial">
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-surface p-8 text-center shadow-[0_6px_24px_rgba(37,39,32,0.04)] sm:p-12">
          <span
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-beige text-gold"
            aria-hidden="true"
          >
            <FiCompass className="h-6 w-6" />
          </span>
          <p className="mt-5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
            Error 404
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.1rem)] font-semibold leading-[1.1] text-ink">
            Page Not Found
          </h1>
          <p className="mx-auto mt-3.5 max-w-md font-sans text-[0.95rem] leading-[1.7] text-muted">
            The page you are looking for may have moved or is no longer
            available. Use the links below to continue exploring{" "}
            {business.name} in {business.shortLocation}.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 font-sans text-[0.9rem] font-semibold text-ivory transition-colors hover:bg-deep-green"
            >
              <FiHome className="h-4 w-4" aria-hidden="true" />
              <span>Back to Homepage</span>
            </Link>
            <Link
              href="/rooms"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-border bg-ivory px-6 py-2.5 font-sans text-[0.9rem] font-medium text-ink transition-colors hover:border-forest"
            >
              <FiArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Explore Our Rooms</span>
            </Link>
          </div>

          <nav
            aria-label="Helpful links"
            className="mt-8 border-t border-border/80 pt-6"
          >
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-sans text-[0.84rem] font-medium text-forest">
              {helpfulLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-deep-green hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
