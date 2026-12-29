import type { IconType } from "react-icons";
import { FiClock, FiMapPin, FiShield, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineBed } from "react-icons/md";
import { homepageFeatures } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { Reveal } from "@/components/ui/Reveal";
import type { FeatureItem } from "@/types";

const iconMap: Record<FeatureItem["iconName"], IconType> = {
  bed: MdOutlineBed,
  "map-pin": FiMapPin,
  users: FiUsers,
  "shield-check": FiShield,
  clock: FiClock,
  whatsapp: FaWhatsapp,
};

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-stay-heading"
      className="bg-ivory py-16 sm:py-20"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Hospitality Essentials"
            title="Why Stay With Us?"
            titleId="why-stay-heading"
            description="Simple, dependable accommodation designed around the needs of pilgrims, families and groups visiting Tirumala."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {homepageFeatures.map((feature, index) => {
            const Icon = iconMap[feature.iconName];
            return (
              <Reveal key={feature.id} delay={index * 0.05} className="h-full">
                <TiltCard3D className="h-full" maxTilt={5}>
                  <div className="group relative h-full overflow-hidden rounded-xl border border-border/90 bg-surface p-6 transition-colors duration-200 hover:border-gold/75">
                  <BorderBeam delaySeconds={index * 1.4} durationSeconds={9} />
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-beige/60 text-gold transition-colors duration-200 group-hover:bg-forest group-hover:text-ivory">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-[1.35rem] font-semibold leading-snug text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 font-sans text-[0.88rem] leading-[1.65] text-muted">
                    {feature.description}
                  </p>
                  </div>
                </TiltCard3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
