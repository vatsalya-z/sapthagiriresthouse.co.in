import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { business } from "@/data/business";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function AboutLocationBanner() {
  return (
    <section
      aria-labelledby="about-location-heading"
      className="relative overflow-hidden bg-deep-green text-ivory"
    >
      {/* Subtle dark-tinted misty Tirumala hills backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        aria-hidden="true"
      >
        <Image
          src="/images/tirumala/about-philosophy-temple.jpg"
          alt=""
          fill
          quality={75}
          sizes="100vw"
          className="object-cover object-left mix-blend-luminosity"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep-green/85 via-deep-green/70 to-deep-green/88"
        aria-hidden="true"
      />

      <div className="container-editorial relative z-10 py-12 sm:py-14 lg:py-16">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Left: Location Address */}
            <div className="flex items-start gap-4 lg:col-span-4">
              <FiMapPin
                className="mt-0.5 h-8 w-8 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <h2
                  id="about-location-heading"
                  className="font-serif text-[1.45rem] font-semibold leading-tight text-ivory"
                >
                  Our Location
                </h2>
                <p className="mt-1.5 font-sans text-[0.87rem] leading-[1.6] text-ivory/85">
                  {business.address.street}, Tirumala,
                  <br />
                  Tirupati Urban, Andhra Pradesh – {business.address.postalCode}
                </p>
              </div>
            </div>

            {/* Center: Divine Destination */}
            <div className="flex items-start gap-4 lg:col-span-5 lg:border-l lg:border-ivory/20 lg:pl-8">
              {/* Minimalist gold Gopuram icon matching BrandLogo geometry */}
              <svg
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              >
                <path
                  d="M14.5 6.5V5M18 6V4M21.5 6.5V5"
                  stroke="#AD8950"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12.5 9C12.5 7.6 13.7 6.5 15 6.5H21C22.3 6.5 23.5 7.6 23.5 9H12.5Z"
                  stroke="#AD8950"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.5 14L12.5 9H23.5L25.5 14H10.5Z"
                  stroke="#AD8950"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 20L10.5 14H25.5L27.5 20H8.5Z"
                  stroke="#AD8950"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 27L8.5 20H27.5L29.5 27H6.5Z"
                  stroke="#AD8950"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.5 30H31.5"
                  stroke="#AD8950"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M15.5 27V23.2C15.5 21.8 16.6 20.8 18 20.8C19.4 20.8 20.5 21.8 20.5 23.2V27"
                  stroke="#F8F6F0"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <h3 className="font-serif text-[1.45rem] font-semibold leading-tight text-ivory">
                  A Stay Close to the Divine Destination
                </h3>
                <p className="mt-1.5 font-sans text-[0.87rem] leading-[1.6] text-ivory/82">
                  Stay conveniently in Tirumala and be closer to the spiritual
                  experience of Sri Venkateswara Swamy Temple.
                </p>
                <Link
                  href="/stay-in-balaji-nagar-tirumala"
                  className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-[0.8rem] font-medium text-gold transition-colors hover:text-ivory"
                >
                  <span>Explore Balaji Nagar Stay Guide</span>
                  <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right: Google Maps CTA */}
            <div className="flex lg:col-span-3 lg:justify-end">
              <LinkButton
                href={business.googleMapsUrl}
                external
                variant="ivory"
                size="md"
                className="rounded-lg px-5 py-3 text-ink hover:bg-beige"
              >
                <FiMapPin className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>View on Google Maps</span>
                <FiArrowRight className="h-4 w-4 text-forest" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
