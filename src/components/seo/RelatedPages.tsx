import Link from "next/link";
import { FiArrowRight, FiCompass } from "react-icons/fi";
import { getRelatedPages } from "@/lib/seo/internalLinks";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { Reveal } from "@/components/ui/Reveal";

interface RelatedPagesProps {
  currentPath: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function RelatedPages({
  currentPath,
  eyebrow = "Continue Exploring",
  title = "Explore Related Pages",
  description = "Helpful accommodation, locality, and visitor resources across Sapthagiri Rest House.",
}: RelatedPagesProps) {
  const pages = getRelatedPages(currentPath);

  if (pages.length === 0) return null;

  return (
    <section
      aria-labelledby={`related-pages-${currentPath.replace(/\W+/g, "-") || "home"}`}
      className="border-t border-border/80 bg-beige/40 py-14 sm:py-16"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            titleId={`related-pages-${currentPath.replace(/\W+/g, "-") || "home"}`}
            description={description}
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pages.map((page, index) => (
            <Reveal key={page.path} delay={index * 0.06} className="h-full">
              <TiltCard3D className="h-full" maxTilt={4.5}>
              <Link
                href={page.path}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-gold/80"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold">
                    {page.eyebrow}
                  </span>
                  <FiCompass
                    className="h-4 w-4 text-gold/80 transition-colors group-hover:text-forest"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-serif text-[1.4rem] font-semibold leading-snug text-ink transition-colors group-hover:text-forest">
                  {page.label}
                </h3>
                <p className="mt-2 font-sans text-[0.87rem] leading-[1.65] text-muted">
                  {page.description}
                </p>
                <span className="mt-auto inline-flex min-h-[38px] items-center gap-1.5 pt-4 font-sans text-[0.82rem] font-semibold text-forest transition-colors group-hover:text-deep-green">
                  <span>Visit Page</span>
                  <FiArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
