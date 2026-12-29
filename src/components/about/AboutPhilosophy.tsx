import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPhilosophy() {
  return (
    <section
      aria-labelledby="about-philosophy-heading"
      className="relative overflow-hidden border-y border-border/80 bg-beige"
    >
      {/* Subtle traditional ornamental motif on far left */}
      <svg
        viewBox="0 0 180 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-auto text-gold opacity-[0.11] lg:block"
      >
        <circle cx="40" cy="60" r="38" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="40" cy="60" r="24" stroke="currentColor" strokeWidth="1.2" />
        <path d="M40 16L54 46L84 60L54 74L40 104L26 74L-4 60L26 46L40 16Z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="40" cy="195" r="46" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="40" cy="195" r="30" stroke="currentColor" strokeWidth="1.2" />
        <path d="M40 142L56 179L93 195L56 211L40 248L24 211L-13 195L24 179L40 142Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      {/* Desktop scenic Tirumala hills & temple gopuram backdrop on right — seamless alpha mask, zero seam */}
      <div
        className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[48%]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, black 42%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, black 42%)",
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/tirumala/about-philosophy-temple.jpg"
          alt=""
          fill
          quality={90}
          sizes="48vw"
          className="object-cover object-[56%_48%]"
        />
      </div>

      <div className="container-editorial relative z-10 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <div className="mb-2.5 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Our Commitment
              </span>
            </div>
            <h2
              id="about-philosophy-heading"
              className="font-serif text-[clamp(2rem,3vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-ink"
            >
              Our Hospitality
              <span className="block text-gold">Philosophy</span>
            </h2>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-5 lg:border-l lg:border-ink/15 lg:pl-8"
          >
            <p className="max-w-lg font-sans text-[0.95rem] leading-[1.72] text-ink/85">
              We believe in offering a clean, comfortable and hassle-free stay
              so that you can focus on your spiritual journey at Tirumala. We
              strive to maintain a welcoming environment for every guest.
            </p>
          </Reveal>
        </div>

        {/* Mobile/tablet framed Tirumala scenery */}
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border lg:hidden">
          <Image
            src="/images/tirumala/about-philosophy-temple.jpg"
            alt="Sri Venkateswara Swamy Temple gopuram framed by lush green Tirumala hills"
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-[70%_40%]"
          />
        </div>
      </div>
    </section>
  );
}

