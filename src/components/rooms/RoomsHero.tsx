import Image from "next/image";
import Link from "next/link";
import { FiChevronRight, FiClock, FiHome, FiMapPin, FiUsers } from "react-icons/fi";
import { MdOutlineBed } from "react-icons/md";
import { business } from "@/data/business";
import { Reveal } from "@/components/ui/Reveal";

const infoItems = [
  {
    icon: MdOutlineBed,
    line1: "Clean & Comfortable Rooms",
    line2: null,
  },
  {
    icon: FiUsers,
    line1: "Suitable for Families & Groups",
    line2: null,
  },
  {
    icon: FiMapPin,
    line1: "Convenient Location",
    line2: `(${business.shortLocation})`,
  },
  {
    icon: FiClock,
    line1: `Check-in: ${business.checkInTime}`,
    line2: `Check-out: ${business.checkOutTime}`,
  },
];

export function RoomsHero() {
  return (
    <section aria-labelledby="rooms-hero-heading" className="bg-ivory">
      {/* Split atmospheric hero matching the approved Rooms design */}
      <div className="relative overflow-hidden bg-ivory">
        {/* Desktop far-left misty Tirumala hillside accent */}
        <div
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[22%] opacity-65"
          style={{
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 42%, transparent 96%)",
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 42%, transparent 96%)",
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/tirumala/about-philosophy-temple.jpg"
            alt=""
            fill
            quality={85}
            sizes="22vw"
            className="object-cover object-left"
          />
        </div>

        {/* Right room photograph — full bleed on mobile top, cleanly masked right column on desktop */}
        <div
          className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:hidden"
        >
          <Image
            src="/images/rooms/double-bed-room.jpg"
            alt="Clean Double Bed Room interior with white linens, wooden bed, and armchairs at Sapthagiri Rest House"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:left-[35%]"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 14%, black 30%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 14%, black 30%)",
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/rooms/double-bed-room.jpg"
            alt="Clean Double Bed Room interior with white linens, wooden bed, and armchairs at Sapthagiri Rest House"
            fill
            priority
            quality={90}
            sizes="65vw"
            className="object-cover object-[center_58%]"
          />
        </div>

        {/* Editorial heading block */}
        <div className="container-editorial relative z-10 flex items-center py-8 sm:py-10 lg:min-h-[410px] lg:py-14 xl:min-h-[440px]">
          <Reveal className="max-w-md lg:max-w-[23.5rem]">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Our Rooms
              </span>
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
            </div>

            <h1
              id="rooms-hero-heading"
              className="font-serif text-[clamp(2.35rem,4.1vw,3.55rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
            >
              Comfortable
              <span className="block">Accommodation</span>
              <span className="block">
                in <span className="text-gold">Tirumala</span>
              </span>
            </h1>

            <p className="mt-4 max-w-[22rem] font-sans text-[0.94rem] leading-[1.68] text-ink/85 sm:text-[0.98rem]">
              Choose from our range of clean, spacious and budget-friendly
              rooms, ideal for families, groups and pilgrims.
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
                Rooms
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* 4-Column Feature Info Strip */}
      <div className="border-b border-border/80 bg-surface/90">
        <div className="container-editorial">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {infoItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.line1}
                  className={`flex flex-col items-start gap-2 px-3 py-4 sm:flex-row sm:items-center sm:justify-center sm:gap-3 sm:px-4 sm:py-5 ${
                    idx % 2 === 0 ? "border-r border-border" : "lg:border-r lg:border-border"
                  } ${idx < 2 ? "border-b border-border lg:border-b-0" : ""} ${
                    idx === infoItems.length - 1 ? "lg:border-r-0" : ""
                  }`}
                >
                  <Icon
                    className="h-6 w-6 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 font-sans text-[0.78rem] font-semibold leading-snug text-ink sm:text-[0.83rem]">
                    <p>{item.line1}</p>
                    {item.line2 && (
                      <p className="font-medium text-ink/80">{item.line2}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
