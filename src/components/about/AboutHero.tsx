import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function AboutHero() {
  return (
    <section aria-labelledby="about-hero-heading" className="bg-ivory">
      {/* Scenic panoramic hero matching the approved About design */}
      <div className="relative overflow-hidden bg-[#eef3f5]">
        {/* Background panoramic building & Tirumala hills image */}
        <div className="relative aspect-[16/9] w-full sm:aspect-[21/9] lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src="/images/exterior/about-hero-banner.jpg"
            alt="Sapthagiri Rest House wide exterior building facade framed by lush green Tirumala hills"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[66%_62%] lg:object-[72%_64%]"
          />
          {/* Smooth wide ivory fade on desktop so heading and subtitle sit cleanly clear of the building wing */}
          <div
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-0"
            style={{
              background:
                "linear-gradient(90deg, #F8F6F0 0%, rgba(248,246,240,0.98) 25%, rgba(248,246,240,0.88) 33%, rgba(248,246,240,0.22) 44%, rgba(248,246,240,0) 53%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Left editorial heading */}
        <div className="container-editorial relative z-10 flex items-center bg-ivory py-8 sm:py-10 lg:min-h-[380px] lg:bg-transparent lg:py-14 xl:min-h-[420px]">
          <Reveal className="max-w-md lg:max-w-[23.5rem]">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                About Us
              </span>
            </div>
            <h1
              id="about-hero-heading"
              className="font-serif text-[clamp(2.35rem,4.1vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
            >
              About Sapthagiri
              <span className="block text-gold">Rest House</span>
            </h1>
            <p className="mt-4 max-w-[21.5rem] font-sans text-[0.94rem] leading-[1.68] text-ink/85 sm:text-[0.98rem]">
              A comfortable and convenient stay option for pilgrims, families
              and groups visiting Tirumala.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Subtle breadcrumb strip matching the reference design */}
      <div className="border-b border-border/80 bg-ivory">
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
                About Us
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
