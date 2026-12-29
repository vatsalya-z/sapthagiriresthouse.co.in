import { FiExternalLink } from "react-icons/fi";
import { FaGoogle, FaStar } from "react-icons/fa";
import { business } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { Reveal } from "@/components/ui/Reveal";

export function GoogleReviews() {
  const filledStars = Math.floor(business.googleRating);

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="border-t border-border/80 bg-ivory pb-16 pt-14 sm:pb-20 sm:pt-16"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Verified Guest Rating"
            title="Trusted by Visiting Pilgrims"
            titleId="google-reviews-heading"
            description="Authentic aggregate rating published directly on our Google Business Profile."
            align="center"
            showHairlines
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <TiltCard3D className="mx-auto max-w-4xl" maxTilt={3.5}>
          <div className="flex flex-col items-center justify-between gap-7 rounded-2xl border border-border bg-surface p-7 text-center sm:p-9 lg:flex-row lg:gap-12 lg:text-left">
            {/* Rating display */}
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-7">
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-[3.35rem] font-semibold leading-none tracking-tight text-ink sm:text-[3.85rem]">
                  {business.googleRating.toFixed(1)}
                </span>
                <span className="font-serif text-2xl font-medium text-muted">
                  / 5
                </span>
              </div>

              <div className="sm:border-l sm:border-border sm:pl-7">
                <div
                  className="flex items-center justify-center gap-1.5 sm:justify-start"
                  aria-label={`Rated ${business.googleRating} out of 5 on Google`}
                >
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <FaStar
                      key={starIdx}
                      className={
                        starIdx < filledStars
                          ? "h-5 w-5 text-gold"
                          : "h-5 w-5 text-border"
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-2 inline-flex items-center gap-2 font-sans text-sm font-semibold text-ink">
                  <FaGoogle className="h-4 w-4 text-[#4285F4]" aria-hidden="true" />
                  <span>Google Business Profile Rating</span>
                </p>
                <p className="mt-0.5 font-sans text-xs text-muted">
                  Based on {business.googleReviewCount} verified Google Reviews
                </p>
              </div>
            </div>

            {/* Truthful note + external Google Reviews link (no fabricated quote) */}
            <div className="flex max-w-sm flex-col items-center gap-4 lg:items-end lg:text-right">
              <p className="font-sans text-sm leading-[1.65] text-muted">
                Read authentic guest impressions and stay feedback published
                directly on our Google Business Profile.
              </p>
              <LinkButton
                href={business.googleReviewsUrl}
                external
                variant="outline"
                size="md"
              >
                <FaGoogle className="h-3.5 w-3.5 text-[#4285F4]" aria-hidden="true" />
                <span>Read Guest Reviews on Google</span>
                <FiExternalLink className="h-4 w-4 text-gold" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
          </TiltCard3D>
        </Reveal>
      </div>
    </section>
  );
}
