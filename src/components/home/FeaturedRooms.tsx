import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineBed } from "react-icons/md";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { Reveal } from "@/components/ui/Reveal";
import { rooms } from "@/data/rooms";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FeaturedRooms() {
  return (
    <section
      aria-labelledby="featured-rooms-heading"
      className="border-y border-border/80 bg-beige py-16 sm:py-20 lg:py-24"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Our Rooms"
            title="Accommodation for a Comfortable Stay"
            titleId="featured-rooms-heading"
            description="Explore our accommodation options and find a suitable space for your Tirumala visit."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {rooms.slice(0, 3).map((room, index) => {
            const roomWhatsappUrl = buildWhatsAppUrl({ roomName: room.name });

            return (
              <Reveal key={room.id} delay={index * 0.08} className="h-full">
                <TiltCard3D className="h-full" maxTilt={5}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-200 hover:border-gold/70">
                  <BorderBeam delaySeconds={index * 2.2} />
                  <Link
                    href={`/rooms#${room.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-beige/60"
                    aria-label={`View details for ${room.name}`}
                  >
                    <Image
                      src={room.image}
                      alt={room.imageAlt}
                      fill
                      quality={90}
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-serif text-[1.5rem] font-semibold leading-tight text-ink">
                      {room.name}
                    </h3>

                    <div className="mt-3 space-y-1.5 border-b border-border/70 pb-4 font-sans text-[0.82rem] text-muted">
                      <p className="flex items-center gap-2">
                        <MdOutlineBed
                          className="h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{room.bedConfiguration}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <FiUsers
                          className="h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{room.suitability}</span>
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <Link
                        href={`/rooms#${room.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[0.84rem] font-medium text-forest transition-colors hover:text-deep-green"
                      >
                        <span>View Details</span>
                        <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <a
                        href={roomWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-ivory px-3.5 py-2 font-sans text-[0.8rem] font-medium text-ink transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                      >
                        <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enquire Now</span>
                      </a>
                    </div>
                  </div>
                  </article>
                </TiltCard3D>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <LinkButton href="/rooms" variant="primary" size="lg">
            <span>View All Rooms</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
