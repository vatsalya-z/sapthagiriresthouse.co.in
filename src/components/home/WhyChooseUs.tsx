import { BedDouble, MapPin, ShieldCheck, Users } from "lucide-react";
import { homepageFeatures } from "@/data/faqs";
import { Reveal } from "@/components/ui/Reveal";
import type { FeatureItem } from "@/types";

const iconMap: Record<FeatureItem["iconName"], typeof BedDouble> = {
  bed: BedDouble,
  "map-pin": MapPin,
  users: Users,
  "shield-check": ShieldCheck,
};

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-stay-heading"
      className="bg-ivory py-16 sm:py-20"
    >
      <div className="container-editorial">
        <Reveal className="flex flex-col items-start justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Hospitality Essentials
            </span>
            <h2
              id="why-stay-heading"
              className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-tight text-ink"
            >
              Why Stay With Us?
            </h2>
          </div>
          <p className="max-w-sm font-sans text-sm leading-relaxed text-muted">
            Simple, dependable accommodation designed around the needs of
            pilgrims, families and groups visiting Tirumala.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {homepageFeatures.map((feature, index) => {
            const Icon = iconMap[feature.iconName];
            return (
              <Reveal key={feature.id} delay={index * 0.06}>
                <div className="group h-full rounded-lg border border-border/80 bg-surface/60 p-6 transition-colors duration-200 hover:border-gold/70 hover:bg-surface">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-beige/60 text-gold transition-colors duration-200 group-hover:bg-forest group-hover:text-ivory">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-[1.28rem] font-semibold leading-snug text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 font-sans text-[0.86rem] leading-[1.6] text-muted">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
