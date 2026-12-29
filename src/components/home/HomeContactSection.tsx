import { FiClock, FiExternalLink, FiMapPin } from "react-icons/fi";
import { business } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { Reveal } from "@/components/ui/Reveal";

export function HomeContactSection() {
  const embedMapUrl =
    "https://maps.google.com/maps?q=Sapthagiri+Rest+House+Balaji+Nagar+Tirumala+Andhra+Pradesh+517504&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section
      aria-labelledby="home-contact-heading"
      className="border-t border-border/80 bg-beige/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Location & Enquiry"
            title="Find Us & Send an Enquiry"
            titleId="home-contact-heading"
            description="Check our verified location in Balaji Nagar, Tirumala and prepare your direct WhatsApp stay enquiry."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Embedded Google Map + Verified Address & Timings */}
          <Reveal className="flex h-full flex-col gap-5 lg:col-span-6">
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_6px_24px_rgba(37,39,32,0.04)]">
              <iframe
                title="Google Map showing Sapthagiri Rest House in Balaji Nagar, Tirumala"
                src={embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block min-h-[300px] w-full flex-1 border-0 sm:min-h-[360px]"
              />

              <div className="flex flex-col items-start justify-between gap-3 border-t border-border bg-surface px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5">
                  <FiMapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-sans text-[0.88rem] font-semibold text-ink">
                      {business.name}
                    </p>
                    <p className="mt-0.5 font-sans text-[0.78rem] leading-relaxed text-muted">
                      {business.address.full}
                    </p>
                  </div>
                </div>
                <a
                  href={business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-border bg-ivory px-4 py-1.5 font-sans text-[0.8rem] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                >
                  <span>Directions</span>
                  <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige/80 text-gold">
                  <FiClock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-sans text-[0.86rem] font-semibold text-ink">
                    Check-in &amp; Check-out Timings
                  </p>
                  <p className="font-sans text-[0.8rem] text-muted">
                    Check-in: {business.checkInTime} &nbsp;&middot;&nbsp; Check-out:{" "}
                    {business.checkOutTime}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Reusable Enquiry Form (non-sticky inside homepage grid) */}
          <Reveal delay={0.08} className="h-full lg:col-span-6">
            <ContactEnquiryForm sticky={false} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
