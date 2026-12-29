import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiChevronRight,
  FiClock,
  FiExternalLink,
  FiHome,
  FiMapPin,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ContactBookingCTA } from "@/components/contact/ContactBookingCTA";
import type { FAQItem } from "@/types";

export const metadata = createPageMetadata({
  title: "Stay in Balaji Nagar, Tirumala (517504)",
  description:
    "Verified address, Google Maps directions, check-in timings, and stay information for Sapthagiri Rest House in Balaji Nagar, Tirumala, Tirupati Urban, Andhra Pradesh 517504.",
  path: "/stay-in-balaji-nagar-tirumala",
  image: "/images/exterior/sapthagiri-rest-house-exterior.jpg",
  keywords: getPageKeywords("/stay-in-balaji-nagar-tirumala"),
});

const localFaqs: FAQItem[] = [
  {
    id: "local-faq-pin",
    question: "Is Sapthagiri Rest House in Tirumala hills or downhill Tirupati?",
    answer:
      "Sapthagiri Rest House is located in Balaji Nagar, Tirumala, Tirupati Urban, Andhra Pradesh 517504. When setting navigation, confirm the destination postal code is 517504 (Tirumala) rather than similarly named localities in downhill Tirupati.",
  },
  {
    id: "local-faq-directions",
    question: "How do I get accurate directions to the property?",
    answer:
      "Use the View on Google Maps button on this page or our Contact page to navigate straight to Sapthagiri Rest House in Balaji Nagar, Tirumala, Andhra Pradesh 517504.",
  },
  {
    id: "local-faq-timings",
    question: "What are the check-in and check-out timings?",
    answer:
      "Standard check-in is 2:00 PM and check-out is 11:00 AM. For early arrival or late check-out requests, please confirm directly with the property before travelling.",
  },
  {
    id: "local-faq-rooms",
    question: "What types of rooms are available at this location?",
    answer:
      "Sapthagiri Rest House offers Double Bed Rooms, Multi Bed Rooms, and Group Rooms suited for individuals, families, and pilgrim groups. Message us on WhatsApp for current availability and details.",
  },
];

export default function BalajiNagarStayPage() {
  const whatsappUrl = buildWhatsAppUrl();
  const embedMapUrl =
    "https://maps.google.com/maps?q=Sapthagiri+Rest+House+Balaji+Nagar+Tirumala+Andhra+Pradesh+517504&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Stay in Balaji Nagar, Tirumala | Sapthagiri Rest House",
            description:
              "Verified locality guide, address (517504), and map directions for Sapthagiri Rest House in Balaji Nagar, Tirumala.",
            path: "/stay-in-balaji-nagar-tirumala",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
            { name: "Balaji Nagar, Tirumala", path: "/stay-in-balaji-nagar-tirumala" },
          ]),
          getFAQPageSchema(localFaqs),
        ]}
      />

      {/* Split HD Hero */}
      <section aria-labelledby="local-hero-heading" className="bg-ivory">
        <div className="relative overflow-hidden bg-ivory">
          <div className="relative aspect-[16/9] w-full lg:hidden">
            <Image
              src="/images/exterior/sapthagiri-rest-house-exterior.jpg"
              alt="Sapthagiri Rest House building exterior in Balaji Nagar, Tirumala"
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 right-0 left-[40%] hidden lg:block"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 8%, black 18%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 8%, black 18%)",
            }}
            aria-hidden="true"
          >
            <Image
              src="/images/exterior/sapthagiri-rest-house-exterior.jpg"
              alt="Sapthagiri Rest House building exterior in Balaji Nagar, Tirumala"
              fill
              priority
              unoptimized
              className="object-cover object-[50%_38%]"
            />
          </div>

          <div className="container-editorial relative z-10 flex items-center py-8 sm:py-10 lg:min-h-[380px] lg:py-14">
            <div className="max-w-lg lg:max-w-[26rem]">
              <div className="mb-3 inline-flex items-center gap-3">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  Location Guide
                </span>
              </div>
              <h1
                id="local-hero-heading"
                className="font-serif text-[clamp(2.2rem,3.9vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
              >
                Accommodation in{" "}
                <span className="text-gold">Balaji Nagar, Tirumala</span>
              </h1>
              <p className="mt-4 font-sans text-[0.95rem] leading-[1.7] text-ink/85">
                {business.name} is situated in {business.shortLocation}{" "}
                ({business.address.postalCode}), providing peaceful
                accommodation for pilgrims, families, and groups visiting Sri
                Venkateswara Swamy Temple.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 font-sans text-[0.88rem] font-semibold text-ivory transition-colors hover:bg-deep-green"
                >
                  <FiMapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open Directions</span>
                  <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 font-sans text-[0.88rem] font-medium text-ink transition-colors hover:border-forest"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="border-y border-border/80 bg-ivory">
          <div className="container-editorial py-3">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 font-sans text-[0.8rem] text-muted">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-forest"
                  >
                    <FiHome className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Home</span>
                  </Link>
                </li>
                <li aria-hidden="true">
                  <FiChevronRight className="h-3.5 w-3.5 text-muted/70" />
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-forest">
                    Contact
                  </Link>
                </li>
                <li aria-hidden="true">
                  <FiChevronRight className="h-3.5 w-3.5 text-muted/70" />
                </li>
                <li aria-current="page" className="font-medium text-ink">
                  Balaji Nagar, Tirumala
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* Verified Address, Locality Disambiguation & Map */}
      <section className="bg-ivory py-14 sm:py-16">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  Verified Address
                </span>
                <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.45rem)] font-semibold leading-tight text-ink">
                  Confirming the Right Locality
                </h2>
                <p className="mt-3 font-sans text-[0.94rem] leading-[1.7] text-muted">
                  Because several places in the region share the name{" "}
                  <strong className="font-semibold text-ink">Balaji Nagar</strong>,
                  always verify that your route is set to{" "}
                  <strong className="font-semibold text-ink">
                    Tirumala, Andhra Pradesh {business.address.postalCode}
                  </strong>{" "}
                  before starting uphill travel.
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-border bg-beige/45 p-6">
                <div className="flex items-start gap-3">
                  <FiMapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div className="font-sans text-sm">
                    <p className="font-semibold text-ink">{business.name}</p>
                    <p className="mt-1 leading-relaxed text-ink/80">
                      {business.address.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-border/80 pt-4">
                  <FiClock className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div className="font-sans text-sm text-ink/85">
                    <p>
                      <span className="font-semibold text-ink">Check-in:</span>{" "}
                      {business.checkInTime}
                    </p>
                    <p className="mt-0.5">
                      <span className="font-semibold text-ink">Check-out:</span>{" "}
                      {business.checkOutTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm font-semibold">
                <Link
                  href="/rooms"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-forest hover:text-deep-green"
                >
                  <span>Explore Our Rooms</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/tirumala-group-accommodation"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-forest hover:text-deep-green"
                >
                  <span>Group Stay Guide</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_6px_22px_rgba(37,39,32,0.05)]">
                <iframe
                  title="Google Map showing Sapthagiri Rest House in Balaji Nagar, Tirumala 517504"
                  src={embedMapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[320px] w-full border-0 sm:h-[380px]"
                />
                <div className="flex flex-col items-start justify-between gap-3 border-t border-border bg-surface px-5 py-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-sans text-[0.88rem] font-semibold text-ink">
                      {business.name}
                    </p>
                    <p className="font-sans text-[0.78rem] text-muted">
                      {business.address.full}
                    </p>
                  </div>
                  <a
                    href={business.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-border bg-ivory px-4 py-1.5 font-sans text-[0.8rem] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                  >
                    <span>View on Google Maps</span>
                    <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="border-t border-border/80 bg-beige/45 py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Arrival Help"
            title="Location & Arrival FAQs"
            description={`Helpful answers for locating ${business.name} in Tirumala.`}
            align="center"
            showHairlines
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion items={localFaqs} defaultOpenId={localFaqs[0].id} />
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/stay-in-balaji-nagar-tirumala" />
      <ContactBookingCTA />
    </>
  );
}
