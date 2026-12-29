import {
  FiArrowRight,
  FiClock,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineBed } from "react-icons/md";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const quickItems = [
  { icon: MdOutlineBed, line1: "Comfortable", line2: "Accommodation" },
  { icon: FiUsers, line1: "Suitable for", line2: "Families & Groups" },
  { icon: FiMapPin, line1: "Convenient", line2: "Tirumala Location" },
  { icon: FiShield, line1: "Clean &", line2: "Well-Maintained" },
];

export function ContactInfoAndMap() {
  const whatsappUrl = buildWhatsAppUrl();
  const embedMapUrl =
    "https://maps.google.com/maps?q=Sapthagiri+Rest+House+Balaji+Nagar+Tirumala+Andhra+Pradesh+517504&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="space-y-9">
      {/* Contact Information */}
      <div>
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            <h2 className="font-serif text-[clamp(1.65rem,2.4vw,2rem)] font-semibold leading-tight text-ink">
              Contact Information
            </h2>
            <span className="h-px w-6 bg-gold lg:hidden" aria-hidden="true" />
          </div>
          <p className="mt-1.5 font-sans text-[0.9rem] leading-relaxed text-muted">
            Reach out to us for room enquiries, availability or any assistance
            regarding your stay at Tirumala.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Our Location Card */}
          <TiltCard3D className="h-full" maxTilt={5.5}>
          <div className="relative flex h-full flex-col items-center overflow-hidden rounded-xl border border-border bg-beige/45 px-4 py-6 text-center">
            <BorderBeam delaySeconds={0} durationSeconds={9} />
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest text-ivory">
              <FiMapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3.5 font-sans text-[0.9rem] font-semibold text-ink">
              Our Location
            </h3>
            <p className="mt-1.5 font-sans text-[0.8rem] leading-[1.6] text-ink/80">
              {business.address.street}, Tirumala,
              <br />
              Tirupati Urban,
              <br />
              Andhra Pradesh {business.address.postalCode}
            </p>
            {(business.phoneDisplay || business.email) && (
              <div className="mt-3 space-y-1 border-t border-border/80 pt-2.5 text-[0.76rem] text-muted">
                {business.phoneDisplay && (
                  <a
                    href={`tel:${business.phoneDisplay.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1 hover:text-forest"
                  >
                    <FiPhone className="h-3 w-3 text-gold" aria-hidden="true" />
                    <span>{business.phoneDisplay}</span>
                  </a>
                )}
                {business.email && (
                  <a
                    href={`mailto:${business.email}`}
                    className="flex items-center justify-center gap-1 hover:text-forest"
                  >
                    <FiMail className="h-3 w-3 text-gold" aria-hidden="true" />
                    <span className="truncate">{business.email}</span>
                  </a>
                )}
              </div>
            )}
          </div>
          </TiltCard3D>

          {/* Check-in / Check-out Card */}
          <TiltCard3D className="h-full" maxTilt={5.5}>
          <div className="relative flex h-full flex-col items-center overflow-hidden rounded-xl border border-border bg-beige/45 px-4 py-6 text-center">
            <BorderBeam delaySeconds={2.4} durationSeconds={9} />
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-ivory">
              <FiClock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3.5 font-sans text-[0.9rem] font-semibold text-ink">
              Check-in / Check-out
            </h3>
            <div className="mt-2 space-y-1 font-sans text-[0.82rem] leading-relaxed text-ink/85">
              <p>
                <span className="font-semibold text-ink">Check-in:</span>{" "}
                {business.checkInTime}
              </p>
              <p>
                <span className="font-semibold text-ink">Check-out:</span>{" "}
                {business.checkOutTime}
              </p>
            </div>
          </div>
          </TiltCard3D>

          {/* Enquire on WhatsApp Card */}
          <TiltCard3D className="h-full" maxTilt={5.5}>
          <div className="relative flex h-full flex-col items-center overflow-hidden rounded-xl border border-border bg-beige/45 px-4 py-6 text-center">
            <BorderBeam delaySeconds={4.8} durationSeconds={9} />
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white">
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3.5 font-sans text-[0.9rem] font-semibold text-ink">
              Enquire on WhatsApp
            </h3>
            <p className="mt-1.5 font-sans text-[0.78rem] leading-[1.55] text-ink/80">
              Get quick assistance for room availability and enquiries.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-forest/40 bg-surface px-3.5 py-1.5 font-sans text-[0.76rem] font-semibold text-ink transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
            >
              <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <FiArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          </TiltCard3D>
        </div>
      </div>

      {/* Find Us on Map */}
      <div>
        <div className="mb-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            <h2 className="font-serif text-[clamp(1.65rem,2.4vw,2rem)] font-semibold leading-tight text-ink">
              Find Us on Map
            </h2>
            <span className="h-px w-6 bg-gold lg:hidden" aria-hidden="true" />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_4px_18px_rgba(37,39,32,0.04)]">
          <iframe
            title="Google Map showing Sapthagiri Rest House in Balaji Nagar, Tirumala"
            src={embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[290px] w-full border-0 sm:h-[310px]"
          />

          {/* Clean flush address bar below map (avoids overlapping Google's built-in place card & satellite button) */}
          <div className="flex flex-col items-start justify-between gap-3 border-t border-border bg-surface px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
            <div>
              <p className="font-sans text-[0.86rem] font-semibold text-ink">
                {business.name}
              </p>
              <p className="mt-0.5 font-sans text-[0.76rem] leading-relaxed text-muted">
                {business.address.full}
              </p>
            </div>
            <a
              href={business.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-ivory px-3.5 py-1.5 font-sans text-[0.78rem] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
            >
              <span>View on Google Maps</span>
              <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Quick Information */}
      <div>
        <div className="mb-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            <h2 className="font-serif text-[clamp(1.55rem,2.2vw,1.85rem)] font-semibold leading-tight text-ink">
              Quick Information
            </h2>
            <span className="h-px w-6 bg-gold lg:hidden" aria-hidden="true" />
          </div>
        </div>

        <div className="grid grid-cols-2 rounded-xl border border-border/80 bg-surface/70 sm:grid-cols-4">
          {quickItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.line2}
                className={`flex flex-col items-center px-3 py-4 text-center ${
                  idx % 2 === 0 ? "border-r border-border" : "sm:border-r sm:border-border"
                } ${idx < 2 ? "border-b border-border sm:border-b-0" : ""} ${
                  idx === quickItems.length - 1 ? "sm:border-r-0" : ""
                }`}
              >
                <Icon
                  className="h-6 w-6 text-gold"
                  aria-hidden="true"
                />
                <p className="mt-2 font-sans text-[0.78rem] font-semibold leading-snug text-ink">
                  {item.line1}
                  <span className="block">{item.line2}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
