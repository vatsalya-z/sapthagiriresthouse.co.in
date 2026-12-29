import Image from "next/image";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { Reveal } from "@/components/ui/Reveal";

export function RoomsBookingCTA() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      aria-labelledby="rooms-booking-cta-heading"
      className="relative overflow-hidden bg-ivory pt-6 pb-16 sm:pt-8 sm:pb-20"
    >
      {/* Misty forested Tirumala hills horizon backdrop */}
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
          <TiltCard3D className="mx-auto max-w-4xl" maxTilt={2.5} sheenTone="gold">
          <div className="rounded-2xl border border-gold/25 bg-deep-green/96 px-6 py-10 text-center text-ivory shadow-[0_14px_36px_rgba(25,55,40,0.22)] sm:px-12 sm:py-12">
            <span
              className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-lg border border-ivory/20 bg-forest/70 text-gold"
              aria-hidden="true"
            >
              <FiCalendar className="h-6 w-6" />
            </span>
            <h2
              id="rooms-booking-cta-heading"
              className="mt-4 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] text-ivory"
            >
              Book Your Stay at Sapthagiri Rest House
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg font-sans text-[0.94rem] leading-relaxed text-ivory/85">
              Get a comfortable and convenient accommodation for your Tirumala
              visit.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ivory px-7 py-2.5 font-sans text-[0.92rem] font-semibold text-ink transition-colors hover:bg-beige"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Enquire Now on WhatsApp</span>
                <FiArrowRight className="h-4 w-4 text-forest" aria-hidden="true" />
              </a>
            </div>
          </div>
          </TiltCard3D>
        </Reveal>
      </div>
    </section>
  );
}
