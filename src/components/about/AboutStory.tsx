import Image from "next/image";
import { BedDouble, MapPin, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const storyHighlights = [
  {
    icon: BedDouble,
    line1: "Comfortable",
    line2: "Accommodation",
  },
  {
    icon: Users,
    line1: "Suitable for",
    line2: "Families & Groups",
  },
  {
    icon: MapPin,
    line1: "Convenient",
    line2: "Tirumala Location",
  },
];

export function AboutStory() {
  return (
    <section
      aria-labelledby="about-story-heading"
      className="bg-ivory py-14 sm:py-18 lg:py-22"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-beige shadow-[0_8px_24px_rgba(37,39,32,0.06)]">
              <Image
                src="/images/rooms/double-bed-room.jpg"
                alt="Clean Double Bed Room interior with white cotton linens, wooden bed, split AC, and two armchairs at Sapthagiri Rest House"
                fill
                quality={90}
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Our Story
              </span>
            </div>

            <h2
              id="about-story-heading"
              className="font-serif text-[clamp(2rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-ink"
            >
              A Trusted Stay in Tirumala
            </h2>

            <p className="mt-4 max-w-xl font-sans text-[0.96rem] leading-[1.72] text-ink/82">
              Located in Balaji Nagar, Tirumala, Sapthagiri Rest House offers
              simple, clean and comfortable accommodation for pilgrims, families
              and groups. Our focus is to provide a peaceful and convenient stay
              experience for visitors to Sri Venkateswara Swamy Temple.
            </p>

            {/* Three-column icon highlight strip with hairline vertical dividers */}
            <div className="mt-8 grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {storyHighlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line2}
                    className={`flex items-center gap-3 py-4 sm:flex-col sm:items-center sm:px-4 sm:py-2 sm:text-center ${
                      idx === 0 ? "sm:pl-0" : ""
                    } ${idx === storyHighlights.length - 1 ? "sm:pr-0" : ""}`}
                  >
                    <Icon
                      className="h-7 w-7 shrink-0 text-gold"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <span className="font-sans text-[0.83rem] font-semibold leading-snug text-ink">
                      {item.line1}
                      <span className="sm:block"> {item.line2}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
