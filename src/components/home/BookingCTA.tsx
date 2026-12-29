import { CalendarCheck, MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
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
          <div className="flex flex-col items-start justify-between gap-7 rounded-xl border border-gold/30 bg-forest/45 px-6 py-9 sm:px-10 sm:py-10 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:gap-5">
              <span
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-gold/40 bg-deep-green/60 text-gold"
                aria-hidden="true"
              >
                <CalendarCheck className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <div>
                <h2
                  id="booking-cta-heading"
                  className="font-serif text-[clamp(1.75rem,3vw,2.3rem)] font-semibold leading-[1.15] text-ivory"
                >
                  Plan Your Stay at Sapthagiri Rest House
                </h2>
                <p className="mt-2 max-w-xl font-sans text-[0.95rem] leading-relaxed text-ivory/82">
                  Find comfortable accommodation for your visit to the sacred
                  hills of Tirumala.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <LinkButton href={whatsappUrl} external variant="ivory" size="lg">
                <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>Enquire Now on WhatsApp</span>
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
