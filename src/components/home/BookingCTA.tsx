import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { LinkButton } from "@/components/ui/Button";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { Reveal } from "@/components/ui/Reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function BookingCTA() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      aria-labelledby="booking-cta-heading"
      className="bg-deep-green py-14 text-ivory sm:py-16"
    >
      <div className="container-editorial">
        <Reveal>
          <TiltCard3D className="mx-auto max-w-4xl" maxTilt={2.5} sheenTone="gold">
          <div className="rounded-2xl border border-gold/30 bg-forest/45 px-6 py-10 text-center sm:px-12 sm:py-12">
            <span
              className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-lg border border-gold/40 bg-deep-green/70 text-gold"
              aria-hidden="true"
            >
              <FiCalendar className="h-6 w-6" />
            </span>

            <h2
              id="booking-cta-heading"
              className="mt-5 font-serif text-[clamp(1.85rem,3.2vw,2.55rem)] font-semibold leading-[1.12] text-ivory"
            >
              Plan Your Stay at Sapthagiri Rest House
            </h2>

            <p className="mx-auto mt-3 max-w-xl font-sans text-[0.95rem] leading-relaxed text-ivory/82">
              Find comfortable accommodation for your visit to the sacred hills
              of Tirumala.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton href={whatsappUrl} external variant="ivory" size="lg">
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Enquire Now on WhatsApp</span>
              </LinkButton>
              <LinkButton
                href="/rooms"
                variant="outline"
                size="lg"
                className="border-ivory/35 bg-transparent text-ivory hover:border-ivory hover:bg-ivory/10 hover:text-ivory"
              >
                <span>Explore Our Rooms</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
          </TiltCard3D>
        </Reveal>
      </div>
    </section>
  );
}
