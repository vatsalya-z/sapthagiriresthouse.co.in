import Image from "next/image";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollDepth3D } from "@/components/ui/ScrollDepth3D";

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
      {/* Crystal-clear HD Tirumala Temple Gopuram right-edge visual (no milky veil, no blur, clean left alpha fade) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[26%] overflow-hidden lg:block xl:w-[29%]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, black 34%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, black 34%)",
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/tirumala/about-philosophy-temple.jpg"
          alt="Sri Venkateswara Swamy Temple gopuram framed by green Tirumala hills"
          fill
          unoptimized
          className="object-cover object-[64%_46%]"
        />
      </div>

      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <Reveal className="lg:col-span-5">
            <ScrollDepth3D variant="photo">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-beige shadow-[0_12px_32px_rgba(37,39,32,0.08)]">
                <Image
                  src="/images/rooms/double-bed-room.jpg"
                  alt="Clean Double Bed Room interior with white linens and wooden armchairs at Sapthagiri Rest House, Tirumala"
                  fill
                  quality={90}
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </ScrollDepth3D>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4">
            <SectionHeading
              eyebrow="About Us"
              title="Welcome to Sapthagiri Rest House"
              titleId="about-preview-heading"
              description="Located in Balaji Nagar, Tirumala, Sapthagiri Rest House provides accommodation for pilgrims, families and groups seeking a comfortable stay during their visit to the sacred hills."
            />

            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-sans text-[0.94rem] font-medium text-ink"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-ivory">
                    <FiCheck className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <LinkButton href="/about" variant="outline" size="md">
                <span>Know More About Us</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
