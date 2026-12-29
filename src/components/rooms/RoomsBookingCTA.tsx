import Image from "next/image";
import { ArrowRight, CalendarCheck, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export function RoomsBookingCTA() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      aria-labelledby="rooms-booking-cta-heading"
      className="relative overflow-hidden bg-ivory pt-6 pb-14 sm:pt-8 sm:pb-16"
    >
      {/* Misty forested Tirumala hills horizon backdrop seamlessly faded into ivory above */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%] opacity-55"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 36%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 36%, black 100%)",
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/tirumala/about-philosophy-temple.jpg"
          alt=""
          fill
          quality={85}
          sizes="100vw"
          className="object-cover object-[center_82%]"
        />
      </div>

      <div className="container-editorial relative z-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-gold/25 bg-deep-green/96 px-6 py-7 text-ivory shadow-[0_14px_36px_rgba(25,55,40,0.22)] sm:px-10 sm:py-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:items-center sm:gap-5">
              <span
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-ivory/20 bg-forest/70 text-ivory"
                aria-hidden="true"
              >
                <CalendarCheck className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <div>
                <h2
                  id="rooms-booking-cta-heading"
                  className="font-serif text-[clamp(1.65rem,2.8vw,2.15rem)] font-semibold leading-[1.15] text-ivory"
                >
                  Book Your Stay at Sapthagiri Rest House
                </h2>
                <p className="mt-1.5 font-sans text-[0.92rem] leading-relaxed text-ivory/85">
                  Get a comfortable and convenient accommodation for your
                  Tirumala visit.
                </p>
              </div>
            </div>

            <div className="flex w-full items-center gap-6 lg:w-auto">
              <span
                className="hidden h-11 w-px bg-ivory/20 lg:block"
                aria-hidden="true"
              />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ivory px-6 py-2.5 font-sans text-[0.9rem] font-semibold text-ink transition-colors hover:bg-beige sm:w-auto"
              >
                <MessageCircle
                  className="h-4 w-4 text-forest"
                  aria-hidden="true"
                />
                <span>Enquire Now on WhatsApp</span>
                <ArrowRight className="h-4 w-4 text-forest" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
