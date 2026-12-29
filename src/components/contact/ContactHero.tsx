import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function ContactHero() {
  return (
    <section aria-labelledby="contact-hero-heading" className="bg-ivory">
      {/* Split atmospheric hero matching the approved Contact design */}
      <div className="relative overflow-hidden bg-ivory">
        {/* Desktop far-left misty Tirumala hills accent */}
        <div
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[22%] opacity-60"
          style={{
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, transparent 96%)",
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, transparent 96%)",
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/tirumala/about-philosophy-temple.jpg"
            alt=""
            fill
            quality={85}
            sizes="22vw"
            className="object-cover object-left"
          />
        </div>

        {/* Mobile/tablet stacked HD exterior photo */}
        <div className="relative aspect-[16/9] w-full lg:hidden">
          <Image
            src="/images/exterior/about-hero-banner.jpg"
            alt="Exterior entrance facade of Sapthagiri Rest House in Balaji Nagar, Tirumala"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[66%_62%]"
          />
        </div>

        {/* Desktop right-side seamless alpha-masked HD exterior photo */}
        <div
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:left-[33%]"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.48) 14%, black 30%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.48) 14%, black 30%)",
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/exterior/about-hero-banner.jpg"
            alt="Exterior entrance facade of Sapthagiri Rest House in Balaji Nagar, Tirumala"
            fill
            priority
            quality={90}
            sizes="67vw"
            className="object-cover object-[62%_64%]"
          />
        </div>

        {/* Left editorial typography */}
        <div className="container-editorial relative z-10 flex items-center py-8 sm:py-10 lg:min-h-[300px] lg:py-12 xl:min-h-[330px]">
          <Reveal className="max-w-lg lg:max-w-[29rem]">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Contact Us
              </span>
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
            </div>

            <h1
              id="contact-hero-heading"
              className="font-serif text-[clamp(2.2rem,3.9vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
            >
              Get in Touch with
              <span className="block">
                Sapthagiri <span className="text-gold">Rest House</span>
              </span>
            </h1>

            <p className="mt-3.5 max-w-[24.5rem] font-sans text-[0.94rem] leading-[1.68] text-ink/85 sm:text-[0.98rem]">
              Have a question or want to enquire about room availability?
              We&apos;re here to help you with your Tirumala stay.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Breadcrumb strip */}
      <div className="border-y border-border/80 bg-ivory">
        <div className="container-editorial py-3">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-sans text-[0.8rem] text-muted">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-forest"
                >
                  <Home className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-muted/70" />
              </li>
              <li aria-current="page" className="font-medium text-ink">
                Contact
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
