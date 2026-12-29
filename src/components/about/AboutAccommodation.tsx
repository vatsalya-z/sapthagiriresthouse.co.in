import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiUsers } from "react-icons/fi";
import { MdOutlineBed } from "react-icons/md";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const accommodationCards = [
  {
    id: "double-bed",
    title: "Double Bed Rooms",
    href: "/rooms#double-bed-room",
    image: "/images/rooms/double-bed-room.jpg",
    alt: "Double Bed Room interior at Sapthagiri Rest House in Tirumala",
    icon: MdOutlineBed,
  },
  {
    id: "multi-bed",
    title: "Multi Bed Rooms",
    href: "/rooms#multi-bed-room",
    image: "/images/rooms/multi-bed-room.jpg",
    alt: "Multi Bed Room featuring two double wooden beds at Sapthagiri Rest House",
    icon: MdOutlineBed,
  },
  {
    id: "group-accommodation",
    title: "Group Accommodation",
    href: "/rooms#group-room",
    image: "/images/rooms/group-room.jpg",
    alt: "Spacious Group Room with bed and wooden seating area at Sapthagiri Rest House",
    icon: FiUsers,
  },
];

export function AboutAccommodation() {
  return (
    <section
      aria-labelledby="about-accommodation-heading"
      className="bg-ivory py-16 sm:py-20"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Accommodation Overview"
            title="Our Accommodation"
            titleId="about-accommodation-heading"
            description="We offer a range of rooms to suit the needs of individuals, families and groups visiting Tirumala."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6">
          {accommodationCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.id} delay={index * 0.07}>
                <TiltCard3D maxTilt={5}>
                <Link
                  href={card.href}
                  className="group relative block overflow-hidden rounded-xl border border-border bg-beige/45 transition-colors duration-200 hover:border-gold/80"
                >
                  <BorderBeam delaySeconds={index * 2} />
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      quality={90}
                      sizes="(max-width: 639px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 bg-surface/95 px-4 py-3.5 text-center transition-colors group-hover:bg-surface">
                    <Icon
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span className="font-sans text-[0.88rem] font-semibold text-ink">
                      {card.title}
                    </span>
                  </div>
                </Link>
                </TiltCard3D>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-9 text-center">
          <LinkButton
            href="/rooms"
            variant="primary"
            size="lg"
            className="rounded-full px-7"
          >
            <span>View Our Rooms</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
