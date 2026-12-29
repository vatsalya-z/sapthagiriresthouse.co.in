import { ExternalLink, Star } from "lucide-react";
import { business } from "@/data/business";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function GoogleReviews() {
  const filledStars = Math.floor(business.googleRating);

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="border-t border-border/80 bg-ivory pb-16 sm:pb-20"
    >
      <div className="container-editorial pt-12 sm:pt-14">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-border bg-surface p-7 sm:p-9 lg:flex-row lg:items-center lg:gap-12">
            {/* Rating display */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-[3.25rem] font-semibold leading-none tracking-tight text-ink sm:text-[3.75rem]">
                  {business.googleRating.toFixed(1)}
                </span>
                <span className="font-serif text-2xl font-medium text-muted">
                  / 5
                </span>
              </div>

              <div className="sm:border-l sm:border-border sm:pl-7">
                <div className="flex items-center gap-1" aria-label={`Rated ${business.googleRating} out of 5 on Google`}>
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={
                        starIdx < filledStars
                          ? "h-5 w-5 fill-gold text-gold"
                          : "h-5 w-5 text-border"
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p
                  id="google-reviews-heading"
                  className="mt-2 font-sans text-sm font-semibold text-ink"
                >
                  Google Business Profile Rating
                </p>
                <p className="font-sans text-xs text-muted">
                  Based on {business.googleReviewCount} verified Google Reviews
                </p>
              </div>
            </div>

            {/* Truthful note + external Google Reviews link (no fabricated quote) */}
            <div className="flex max-w-md flex-col items-start gap-4 lg:items-end lg:text-right">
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
                <span>Read Guest Reviews on Google</span>
                <ExternalLink className="h-4 w-4 text-gold" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
