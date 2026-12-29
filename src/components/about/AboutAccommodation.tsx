import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Users } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const accommodationCards = [
  {
    id: "double-bed",
    title: "Double Bed Rooms",
    href: "/rooms#double-bed-room",
    image: "/images/rooms/double-bed-room.jpg",
    alt: "Double Bed Room interior at Sapthagiri Rest House in Tirumala",
    icon: BedDouble,
  },
  {
    id: "multi-bed",
    title: "Multi Bed Rooms",
    href: "/rooms#multi-bed-room",
    image: "/images/rooms/multi-bed-room.jpg",
    alt: "Multi Bed Room featuring two double wooden beds at Sapthagiri Rest House",
    icon: BedDouble,
  },
  {
    id: "group-accommodation",
    title: "Group Accommodation",
    href: "/rooms#group-room",
    image: "/images/rooms/group-room.jpg",
    alt: "Spacious Group Room with bed and wooden seating area at Sapthagiri Rest House",
    icon: Users,
  },
];

export function AboutAccommodation() {
  return (
    <section
      aria-labelledby="about-accommodation-heading"
      className="bg-ivory py-14 sm:py-18 lg:py-22"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-7">
          {/* Left introduction column */}
          <Reveal className="lg:col-span-4 xl:col-span-3">
            <div className="mb-2.5 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">
                Accommodation Overview
              </span>
            </div>
            <h2
              id="about-accommodation-heading"
              className="font-serif text-[clamp(1.95rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-ink"
            >
              Our Accommodation
            </h2>
            <p className="mt-3 font-sans text-[0.9rem] leading-[1.68] text-muted">
              We offer a range of rooms to suit the needs of individuals,
              families and groups visiting Tirumala.
            </p>
            <div className="mt-6">
              <LinkButton
                href="/rooms"
                variant="primary"
                size="md"
                className="rounded-full px-6"
              >
                <span>View Our Rooms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </Reveal>

          {/* Right 3 room preview cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8 lg:gap-5 xl:col-span-9">
            {accommodationCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.id} delay={index * 0.07}>
                  <Link
                    href={card.href}
                    className="group block overflow-hidden rounded-xl border border-border bg-beige/45 transition-colors duration-200 hover:border-gold/80"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        quality={90}
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 33vw, 24vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex items-center justify-center gap-2 bg-surface/90 px-3 py-3 text-center transition-colors group-hover:bg-surface">
                      <Icon
                        className="h-4 w-4 shrink-0 text-gold"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span className="font-sans text-[0.84rem] font-semibold text-ink">
                        {card.title}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
