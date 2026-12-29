import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryBookingCTA() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      aria-labelledby="gallery-booking-cta-heading"
      className="relative overflow-hidden bg-ivory pt-4 pb-16 sm:pt-6 sm:pb-20"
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
            {/* Antique gold temple gopuram emblem */}
            <svg
              width="48"
              height="48"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mx-auto"
            >
              <path
                d="M14.5 6.5V5M18 6V4M21.5 6.5V5"
                stroke="#AD8950"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M12.5 9C12.5 7.6 13.7 6.5 15 6.5H21C22.3 6.5 23.5 7.6 23.5 9H12.5Z"
                fill="#AD8950"
                fillOpacity="0.85"
              />
              <path
                d="M10.5 14L12.5 9H23.5L25.5 14H10.5Z"
                stroke="#AD8950"
                strokeWidth="1.4"
                fill="#AD8950"
                fillOpacity="0.35"
              />
              <path
                d="M8.5 20L10.5 14H25.5L27.5 20H8.5Z"
                stroke="#AD8950"
                strokeWidth="1.4"
                fill="#AD8950"
                fillOpacity="0.45"
              />
              <path
                d="M6.5 27L8.5 20H27.5L29.5 27H6.5Z"
                stroke="#AD8950"
                strokeWidth="1.4"
                fill="#AD8950"
                fillOpacity="0.6"
              />
              <path
                d="M4.5 30H31.5"
                stroke="#E5DED1"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M15.5 27V23.2C15.5 21.8 16.6 20.8 18 20.8C19.4 20.8 20.5 21.8 20.5 23.2V27"
                fill="#193728"
              />
            </svg>

            <h2
              id="gallery-booking-cta-heading"
              className="mt-4 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] text-ivory"
            >
              Plan Your Stay with Confidence
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg font-sans text-[0.94rem] leading-relaxed text-ivory/85">
              Comfortable, clean and convenient accommodation in Tirumala.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ivory px-7 py-2.5 font-sans text-[0.92rem] font-semibold text-ink transition-colors hover:bg-beige"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Enquire Now on WhatsApp</span>
              </a>
              <Link
                href="/rooms"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ivory/35 px-6 py-2.5 font-sans text-[0.9rem] font-medium text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                <span>View Our Rooms</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          </TiltCard3D>
        </Reveal>
      </div>
    </section>
  );
}
