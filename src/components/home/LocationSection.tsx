import Image from "next/image";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { business } from "@/data/business";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function LocationSection() {
  return (
    <section
      aria-labelledby="location-heading"
      className="relative overflow-hidden bg-deep-green text-ivory"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Authentic Tirumala temple night photograph */}
        <div className="relative min-h-[240px] sm:min-h-[300px] lg:col-span-6 lg:min-h-[380px]">
          <Image
            src="/images/tirumala/tirumala-temple-night.jpg"
            alt="Illuminated Sri Venkateswara Swamy Temple gopuram in Tirumala at night"
            fill
            quality={90}
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-[center_78%]"
          />
          {/* Subtle fade blending photo smoothly into the forest green content column on desktop */}
          <div
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(25,55,40,0) 58%, rgba(25,55,40,0.92) 96%, #193728 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Location copy & directions */}
        <div className="flex items-center px-5 py-14 sm:px-8 lg:col-span-6 lg:px-14 lg:py-16">
          <Reveal className="max-w-lg">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
                Location
              </span>
              <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
            </div>

            <h2
              id="location-heading"
              className="font-serif text-[clamp(2rem,3.3vw,2.65rem)] font-semibold leading-[1.12] text-ivory"
            >
              Experience the Spiritual Beauty of Tirumala
            </h2>

            <p className="mt-4 font-sans text-[0.95rem] leading-[1.7] text-ivory/82">
              Sapthagiri Rest House is situated in Balaji Nagar, Tirumala,
              providing a convenient accommodation option for visitors to the
              sacred destination.
            </p>

            <div className="mt-5 flex items-start gap-2.5 border-l-2 border-gold pl-4 font-sans text-sm text-ivory/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{business.address.full}</span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <LinkButton
                href={business.googleMapsUrl}
                external
                variant="ivory"
                size="md"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/contact"
                variant="outline"
                size="md"
                className="border-ivory/35 bg-transparent text-ivory hover:border-ivory hover:bg-ivory/10 hover:text-ivory"
              >
                <span>Contact Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
