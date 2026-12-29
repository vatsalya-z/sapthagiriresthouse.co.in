import Image from "next/image";
import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";

export function BlogHero() {
  return (
    <section aria-labelledby="blog-hero-heading" className="bg-ivory">
      {/* Split atmospheric hero matching the approved Blog design */}
      <div className="relative overflow-hidden bg-ivory">
        {/* Mobile/tablet stacked HD Tirumala temple photo */}
        <div className="relative aspect-[16/9] w-full lg:hidden">
          <Image
            src="/images/tirumala/about-philosophy-temple.jpg"
            alt="Sri Venkateswara Swamy Temple gopuram framed by lush green Tirumala hills"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[64%_42%]"
          />
        </div>

        {/* Desktop right-side seamless alpha-masked HD temple photo */}
        <div
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:left-[32%]"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 16%, black 34%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 16%, black 34%)",
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/tirumala/about-philosophy-temple.jpg"
            alt="Sri Venkateswara Swamy Temple gopuram framed by lush green Tirumala hills"
            fill
            priority
            quality={90}
            sizes="68vw"
            className="object-cover object-[58%_44%]"
          />
        </div>

        {/* Left editorial typography */}
        <div className="container-editorial relative z-10 flex items-center py-8 sm:py-10 lg:min-h-[300px] lg:py-12 xl:min-h-[330px]">
          <Reveal className="max-w-lg lg:max-w-[30rem]">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Our Blog
              </span>
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
            </div>

            <h1
              id="blog-hero-heading"
              className="font-serif text-[clamp(2.25rem,4vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            >
              Tirumala Travel Guide
              <span className="block">
                &amp; <span className="text-gold">Pilgrimage</span> Insights
              </span>
            </h1>

            <p className="mt-3.5 max-w-[26rem] font-sans text-[0.94rem] leading-[1.68] text-ink/85 sm:text-[0.98rem]">
              Helpful travel guides, temple information, accommodation tips and
              updates for your Tirumala visit.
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
                Blog
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
