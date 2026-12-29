import { FiMapPin, FiShield, FiStar, FiUsers } from "react-icons/fi";
import { MdOutlineBed, MdOutlineApartment } from "react-icons/md";
import { Reveal } from "@/components/ui/Reveal";

const facilities = [
  { icon: MdOutlineBed, line1: "Clean & Hygienic", line2: "Rooms" },
  { icon: FiStar, line1: "Well-Maintained", line2: "Facilities" },
  { icon: FiUsers, line1: "Suitable for", line2: "Groups" },
  { icon: FiMapPin, line1: "Peaceful", line2: "Location" },
  { icon: MdOutlineApartment, line1: "Spacious", line2: "Accommodation" },
  { icon: FiShield, line1: "Safe &", line2: "Secure Premises" },
];

export function RoomsFacilities() {
  return (
    <section
      aria-labelledby="facilities-heading"
      className="border-y border-border/80 bg-beige/55 py-14 sm:py-16"
    >
      <div className="container-editorial">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mb-2.5 inline-flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
            <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Room Amenities
            </span>
            <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
          </div>
          <h2
            id="facilities-heading"
            className="font-serif text-[clamp(2rem,3.2vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-ink"
          >
            Facilities &amp; Features
          </h2>
          <p className="mt-2.5 font-sans text-[0.94rem] leading-[1.65] text-muted">
            Our rooms are designed to provide a simple, clean and comfortable
            stay for all guests.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {facilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.line1 + item.line2}
                delay={idx * 0.04}
                className={`${idx < 4 ? "border-b border-border sm:border-b-0" : ""} ${
                  idx < 5 ? "lg:border-r lg:border-border" : ""
                } ${idx % 2 === 0 ? "border-r border-border sm:border-r-0" : ""}`}
              >
                <div className="flex flex-col items-center px-3 py-5 text-center lg:py-2">
                  <Icon
                    className="h-7 w-7 text-gold"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-sans text-[0.83rem] font-semibold leading-snug text-ink">
                    {item.line1}
                    <span className="block">{item.line2}</span>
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
