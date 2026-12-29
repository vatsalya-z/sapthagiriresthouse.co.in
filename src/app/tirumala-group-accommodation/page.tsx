import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheck,
  FiChevronRight,
  FiClock,
  FiHome,
  FiUsers,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineBed } from "react-icons/md";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { rooms } from "@/data/rooms";
import { business } from "@/data/business";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getRoomsItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { RoomsBookingCTA } from "@/components/rooms/RoomsBookingCTA";
import type { FAQItem } from "@/types";

export const metadata = createPageMetadata({
  title: "Group & Family Accommodation in Tirumala",
  description:
    "Explore Multi Bed Rooms, Group Rooms, and Double Bed Rooms at Sapthagiri Rest House in Balaji Nagar, Tirumala for extended families and travelling pilgrim groups.",
  path: "/tirumala-group-accommodation",
  image: "/images/rooms/multi-bed-room.jpg",
  keywords: getPageKeywords("/tirumala-group-accommodation"),
});

const groupFaqs: FAQItem[] = [
  {
    id: "group-faq-rooms",
    question: "Which room layouts are suited for families and pilgrim groups?",
    answer:
      "Multi Bed Rooms (two double beds) and spacious Group Rooms (with a double bed and dedicated table seating) are suited for families and groups. Double Bed Rooms can also be combined when booking for multiple couples or elders.",
  },
  {
    id: "group-faq-occupancy",
    question: "How can we confirm exact occupancy limits for our group?",
    answer:
      "Exact guest capacity, extra-bed availability, and current tariff depend on the selected room arrangement and travel date. Please message us on WhatsApp with your total headcount (adults, elders, and children) for accurate confirmation.",
  },
  {
    id: "group-faq-timings",
    question: "What are the check-in and check-out timings for group stays?",
    answer:
      "Standard check-in time is 2:00 PM and check-out time is 11:00 AM. Groups arriving early or departing late should coordinate timing with the property in advance.",
  },
  {
    id: "group-faq-id",
    question: "What documents should group members carry on arrival?",
    answer:
      "Please carry valid original government-issued photo identification for all staying guests, along with your Tirumala darshan confirmation if scheduled.",
  },
];

const groupChecklist = [
  "Share total headcount (adults, senior citizens, and children) before arrival.",
  "Confirm standard check-in (2:00 PM) and check-out (11:00 AM) against your bus or train schedule.",
  "Carry original government-issued photo IDs for every guest.",
  "Confirm exact room count, current amenities, and tariff directly with the property.",
  "Verify the navigation pin points to Balaji Nagar, Tirumala (517504) rather than downhill Tirupati.",
];

export default function GroupAccommodationPage() {
  const orderedRooms = [
    rooms.find((r) => r.slug === "multi-bed-room"),
    rooms.find((r) => r.slug === "group-room"),
    rooms.find((r) => r.slug === "double-bed-room"),
  ].filter((r): r is NonNullable<typeof r> => Boolean(r));

  const groupWhatsappUrl = buildWhatsAppUrl({
    message:
      "Namaste, I am planning a family/group stay at Sapthagiri Rest House, Balaji Nagar, Tirumala. Please share room availability and occupancy details for our group.",
  });

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Group & Family Accommodation in Tirumala | Sapthagiri Rest House",
            description:
              "Multi-bed and group accommodation options in Balaji Nagar, Tirumala for families and pilgrim groups.",
            path: "/tirumala-group-accommodation",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rooms", path: "/rooms" },
            { name: "Group Accommodation", path: "/tirumala-group-accommodation" },
          ]),
          getFAQPageSchema(groupFaqs),
          getRoomsItemListSchema("/tirumala-group-accommodation"),
        ]}
      />

      {/* Split HD Hero */}
      <section aria-labelledby="group-hero-heading" className="bg-ivory">
        <div className="relative overflow-hidden bg-ivory">
          <div className="relative aspect-[16/10] w-full lg:hidden">
            <Image
              src="/images/rooms/multi-bed-room.jpg"
              alt="Multi Bed Room with two double wooden beds at Sapthagiri Rest House in Tirumala"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:left-[40%]"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 14%, black 28%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 14%, black 28%)",
            }}
            aria-hidden="true"
          >
            <Image
              src="/images/rooms/multi-bed-room.jpg"
              alt="Multi Bed Room with two double wooden beds at Sapthagiri Rest House in Tirumala"
              fill
              priority
              quality={90}
              sizes="60vw"
              className="object-cover object-center"
            />
          </div>

          <div className="container-editorial relative z-10 flex items-center py-8 sm:py-10 lg:min-h-[380px] lg:py-14">
            <div className="max-w-lg lg:max-w-[26rem]">
              <div className="mb-3 inline-flex items-center gap-3">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  Families &amp; Pilgrim Groups
                </span>
              </div>
              <h1
                id="group-hero-heading"
                className="font-serif text-[clamp(2.2rem,3.9vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
              >
                Group Accommodation in{" "}
                <span className="text-gold">Tirumala</span>
              </h1>
              <p className="mt-4 font-sans text-[0.95rem] leading-[1.7] text-ink/85">
                Practical multi-bed and spacious room layouts at{" "}
                {business.name}, located in {business.shortLocation}, helping
                families and travelling groups rest comfortably together.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={groupWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 font-sans text-[0.88rem] font-semibold text-ivory transition-colors hover:bg-deep-green"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire for a Group</span>
                </a>
                <Link
                  href="/rooms"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 font-sans text-[0.88rem] font-medium text-ink transition-colors hover:border-forest"
                >
                  <span>View All Rooms</span>
                  <FiArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="border-y border-border/80 bg-ivory">
          <div className="container-editorial py-3">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 font-sans text-[0.8rem] text-muted">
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
                <li>
                  <Link href="/rooms" className="transition-colors hover:text-forest">
                    Rooms
                  </Link>
                </li>
                <li aria-hidden="true">
                  <FiChevronRight className="h-3.5 w-3.5 text-muted/70" />
                </li>
                <li aria-current="page" className="font-medium text-ink">
                  Group Accommodation
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* Recommended Room Layouts */}
      <section className="bg-ivory py-14 sm:py-16">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Room Layouts"
            title="Rooms Suited for Families & Groups"
            description="Browse verified photographs of our current room arrangements. Occupancy limits, facilities, and tariff are confirmed directly upon enquiry."
            align="center"
            showHairlines
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {orderedRooms.map((room, idx) => (
              <TiltCard3D key={room.id} className="h-full" maxTilt={5}>
              <article
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_4px_18px_rgba(37,39,32,0.04)]"
              >
                <BorderBeam delaySeconds={idx * 2} />
                <div className="relative aspect-[16/10] w-full bg-beige">
                  <Image
                    src={room.image}
                    alt={room.imageAlt}
                    fill
                    quality={90}
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-[1.45rem] font-semibold text-ink">
                    {room.name}
                  </h3>
                  <p className="mt-2 font-sans text-[0.86rem] leading-[1.65] text-muted">
                    {room.shortDescription}
                  </p>
                  <div className="mt-4 space-y-1.5 font-sans text-[0.82rem] text-ink/85">
                    <p className="flex items-center gap-2">
                      <MdOutlineBed className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{room.bedConfiguration}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FiUsers className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{room.suitability}</span>
                    </p>
                  </div>
                  <div className="mt-auto pt-5">
                    <a
                      href={buildWhatsAppUrl({ roomName: room.name })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 font-sans text-[0.84rem] font-semibold text-ivory transition-colors hover:bg-deep-green"
                    >
                      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                      <span>Enquire About {room.name}</span>
                    </a>
                  </div>
                </div>
              </article>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Group Planning Checklist */}
      <section className="border-y border-border/80 bg-beige/55 py-14 sm:py-16">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Planning Checklist
              </span>
              <h2 className="mt-2 font-serif text-[clamp(1.95rem,3vw,2.5rem)] font-semibold leading-tight text-ink">
                Tips for a Smooth Group Pilgrimage Stay
              </h2>
              <p className="mt-3 font-sans text-[0.94rem] leading-[1.7] text-muted">
                Coordinating several family members on a Tirumala visit is much
                calmer when check-in timings, IDs, and navigation are agreed
                before departure.
              </p>
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm text-ink">
                <FiClock className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>
                  Check-in: {business.checkInTime} &nbsp;&middot;&nbsp;
                  Check-out: {business.checkOutTime}
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                <Link
                  href="/stay-in-balaji-nagar-tirumala"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-forest hover:text-deep-green"
                >
                  <span>Balaji Nagar Location Guide</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog/how-to-plan-a-family-trip-to-tirumala"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-forest hover:text-deep-green"
                >
                  <span>Family Trip Guide</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="space-y-3 rounded-2xl border border-border bg-surface p-6 sm:p-7">
                {groupChecklist.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 font-sans text-[0.93rem] leading-[1.65] text-ink/85"
                  >
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-ivory">
                      <FiCheck className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Group FAQs */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Group Stays"
            title="Group Stay FAQs"
            description={`Quick answers for families and pilgrim groups planning their visit to ${business.shortLocation}.`}
            align="center"
            showHairlines
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion items={groupFaqs} defaultOpenId={groupFaqs[0].id} />
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/tirumala-group-accommodation" />
      <RoomsBookingCTA />
    </>
  );
}
