import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  "Comfortable Accommodation",
  "Suitable for Families and Groups",
  "Convenient Tirumala Location",
];

export function AboutPreview() {
  return (
    <section
      aria-labelledby="about-preview-heading"
      className="relative overflow-hidden bg-ivory py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Tirumala gopuram architectural accent on desktop right edge */}
      <div
        className="pointer-events-none absolute top-0 right-0 bottom-0 hidden w-[32%] overflow-hidden opacity-[0.22] lg:block"
        aria-hidden="true"
      >
        <Image
          src="/images/tirumala/tirumala-temple-day.jpg"
          alt=""
          fill
          quality={90}
          sizes="32vw"
          className="object-cover object-left"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #F8F6F0 0%, rgba(248,246,240,0.6) 45%, rgba(248,246,240,0.1) 100%)",
          }}
        />
      </div>

      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-beige shadow-[0_8px_24px_rgba(37,39,32,0.06)]">
              <Image
                src="/images/rooms/double-bed-room.jpg"
                alt="Clean Double Bed Room interior with white linens and wooden armchairs at Sapthagiri Rest House, Tirumala"
                fill
                quality={90}
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Us"
              title="Welcome to Sapthagiri Rest House"
              description="Located in Balaji Nagar, Tirumala, Sapthagiri Rest House provides accommodation for pilgrims, families and groups seeking a comfortable stay during their visit to the sacred hills."
            />

            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-sans text-[0.94rem] font-medium text-ink"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-ivory">
                    <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <LinkButton href="/about" variant="outline" size="md">
                <span>Know More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
