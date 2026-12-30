"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiUser,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineBed } from "react-icons/md";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { rooms } from "@/data/rooms";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { Reveal } from "@/components/ui/Reveal";
import type { RoomCategory } from "@/types";

export function RoomsGrid() {
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const closeModal = useCallback(() => setSelectedRoom(null), []);

  useEffect(() => {
    if (!selectedRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedRoom, closeModal]);

  return (
    <section
      aria-labelledby="room-types-heading"
      className="bg-ivory py-14 sm:py-18 lg:py-20"
    >
      <div className="container-editorial">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mb-2.5 inline-flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
            <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Our Accommodation
            </span>
            <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
          </div>
          <h2
            id="room-types-heading"
            className="font-serif text-[clamp(2.1rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-ink"
          >
            Room Types
          </h2>
          <p className="mt-2.5 font-sans text-[0.95rem] leading-[1.65] text-muted">
            Simple, clean and well-maintained rooms to ensure a comfortable stay
            during your Tirumala visit.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-stretch justify-center gap-6 lg:gap-7">
          {rooms.map((room, index) => {
            const roomWhatsappUrl = buildWhatsAppUrl({ roomName: room.name });

            return (
              <Reveal
                key={room.id}
                delay={index * 0.08}
                className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.17rem)]"
              >
                <TiltCard3D className="h-full" maxTilt={5}>
                <article
                  id={room.slug}
                  className="group relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_6px_24px_rgba(37,39,32,0.05)] transition-colors duration-200 hover:border-gold/70"
                >
                  <BorderBeam delaySeconds={index * 2.2} />
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("room_details_open", { room_name: room.name });
                      setSelectedRoom(room);
                    }}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-beige text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    aria-label={`Inspect details for ${room.name}`}
                  >
                    <Image
                      src={room.image}
                      alt={room.imageAlt}
                      fill
                      quality={95}
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-serif text-[1.5rem] font-semibold leading-tight text-ink">
                      {room.name}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[0.83rem] text-ink/85">
                      <span className="inline-flex items-center gap-1.5">
                        <FiUser
                          className="h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{room.guestRangeLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MdOutlineBed
                          className="h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{room.shortBedLabel}</span>
                      </span>
                    </div>

                    <div className="mt-auto grid grid-cols-1 gap-2.5 pt-5 xl:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => {
                          trackEvent("room_details_open", { room_name: room.name });
                          setSelectedRoom(room);
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-gold/60 bg-ivory/75 px-3 py-2 font-sans text-[0.82rem] font-medium text-ink transition-colors hover:border-forest hover:bg-ivory"
                      >
                        <span>View Details</span>
                        <FiArrowRight
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={roomWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("whatsapp_click", {
                            source: "room_card",
                            room_name: room.name,
                          })
                        }
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-forest px-3 py-2 font-sans text-[0.82rem] font-medium text-ivory transition-colors hover:bg-deep-green"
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

        {/* Contextual internal links to Group & Location guides */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-xl border border-border bg-surface px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="font-sans text-[0.86rem] text-muted">
            Planning a stay for an extended family or pilgrim group, or checking
            the exact Tirumala locality?
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[0.84rem] font-semibold">
            <Link
              href="/tirumala-group-accommodation"
              className="inline-flex min-h-[38px] items-center gap-1 text-forest transition-colors hover:text-deep-green"
            >
              <span>Group Stay Guide</span>
              <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/stay-in-balaji-nagar-tirumala"
              className="inline-flex min-h-[38px] items-center gap-1 text-forest transition-colors hover:text-deep-green"
            >
              <span>Balaji Nagar Guide</span>
              <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Accessible Room Details Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={closeModal}
              className="absolute inset-0 bg-ink/75"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-ivory shadow-2xl"
            >
              <div className="relative h-52 w-full shrink-0 bg-beige sm:h-60">
                <Image
                  src={selectedRoom.image}
                  alt={selectedRoom.imageAlt}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 95vw, 672px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close room details"
                  className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/75 text-ivory transition-colors hover:bg-forest"
                >
                  <FiX className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  {selectedRoom.suitability}
                </p>
                <h3
                  id="room-modal-title"
                  className="mt-1 font-serif text-[1.85rem] font-semibold leading-tight text-ink sm:text-[2rem]"
                >
                  {selectedRoom.name}
                </h3>
                <p className="mt-2.5 font-sans text-[0.92rem] leading-[1.65] text-muted">
                  {selectedRoom.shortDescription}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl border border-border bg-surface p-3.5 text-sm sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 text-ink">
                    <FiUser className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{selectedRoom.guestRangeLabel} (confirm on enquiry)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink">
                    <MdOutlineBed className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{selectedRoom.bedConfiguration}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink sm:col-span-2">
                    <FiClock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      Check-in: {business.checkInTime} &nbsp;&middot;&nbsp;
                      Check-out: {business.checkOutTime}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {selectedRoom.highlights.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-beige/60 px-3 py-1 font-sans text-xs font-medium text-ink"
                    >
                      <FiCheck className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3.5 font-sans text-xs leading-relaxed text-muted">
                  Exact occupancy, current amenities, and tariff details are
                  confirmed directly by the property upon enquiry.
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-border bg-surface px-5 py-2.5 font-sans text-sm font-medium text-ink transition-colors hover:border-forest"
                  >
                    Close
                  </button>
                  <a
                    href={buildWhatsAppUrl({ roomName: selectedRoom.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", {
                        source: "room_modal",
                        room_name: selectedRoom.name,
                      })
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 font-sans text-sm font-medium text-ivory transition-colors hover:bg-deep-green"
                  >
                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
