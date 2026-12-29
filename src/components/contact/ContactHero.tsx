import Image from "next/image";
import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";

export function ContactHero() {
  return (
    <section aria-labelledby="contact-hero-heading" className="bg-ivory">
      {/* Split atmospheric hero matching the approved Contact design */}
      <div className="relative overflow-hidden bg-ivory">
        {/* Desktop far-left misty Tirumala hills accent — very gentle opacity for crisp subtitle contrast */}
        <div
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[16%] opacity-30"
          style={{
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 40%, transparent 96%)",
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 40%, transparent 96%)",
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

        {/* Mobile/tablet stacked original HD exterior photo */}
        <div className="relative aspect-[16/9] w-full lg:hidden">
          <Image
            src="/images/exterior/sapthagiri-rest-house-exterior.jpg"
            alt="Sapthagiri Rest House building exterior in Balaji Nagar, Tirumala"
            fill
            priority
            unoptimized
            className="object-cover object-center"
          />
        </div>

        {/* Desktop right-side original HD exterior photo (narrow left alpha-mask) */}
        <div
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:left-[38%]"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 8%, black 18%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 8%, black 18%)",
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/exterior/sapthagiri-rest-house-exterior.jpg"
            alt="Sapthagiri Rest House building exterior in Balaji Nagar, Tirumala"
            fill
            priority
            unoptimized
            className="object-cover object-[50%_38%]"
          />
        </div>

        {/* Left editorial typography */}
        <div className="container-editorial relative z-10 flex items-center py-8 sm:py-10 lg:min-h-[410px] lg:py-14 xl:min-h-[450px]">
          <Reveal className="max-w-lg lg:max-w-[26.5rem]">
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
                  <FiHome className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <FiChevronRight className="h-3.5 w-3.5 text-muted/70" />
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
