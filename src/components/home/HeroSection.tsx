"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Clock,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const infoItems = [
  {
    icon: BedDouble,
    title: "Comfortable Accommodation",
    detail: "For individuals & families",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    detail: business.shortLocation,
  },
  {
    icon: Users,
    title: "Group Accommodation",
    detail: "Ideal for pilgrim groups",
  },
  {
    icon: Clock,
    title: "Check-in / Check-out",
    detail: `${business.checkInTime} – ${business.checkOutTime}`,
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Welcome to Sapthagiri Rest House"
      className="relative bg-ivory pb-8 sm:pb-12"
    >
      {/* Desktop full-width photographic hero */}
      <div className="relative overflow-hidden">
        {/* Background exterior photograph — cleanly positioned on right 64% on desktop so full signage is unobstructed */}
        <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[36%] lg:aspect-auto">
          <Image
            src="/images/exterior/sapthagiri-hero-exterior.jpg"
            alt="Exterior entrance facade of Sapthagiri Rest House in Balaji Nagar, Tirumala"
            fill
            priority
            quality={90}
            sizes="(max-width: 1023px) 100vw, 64vw"
            className="object-cover object-[38%_center] lg:object-[32%_center]"
          />
          {/* Gentle left seam blend into the ivory text column without touching the signboard */}
          <div
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-32"
            style={{
              background:
                "linear-gradient(90deg, #F8F6F0 0%, rgba(248,246,240,0.82) 32%, rgba(248,246,240,0) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-20"
            style={{
              background:
                "linear-gradient(180deg, rgba(248,246,240,0) 0%, rgba(248,246,240,0.75) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Hero text content */}
        <div className="container-editorial relative z-10 flex items-center py-8 sm:py-10 lg:min-h-[560px] lg:py-20 xl:min-h-[600px]">
          <div className="max-w-xl lg:max-w-[28rem] xl:max-w-[30rem]">
            <motion.div
              {...fadeUp(0)}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-muted">
                Tirumala, Andhra Pradesh
              </span>
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-serif text-[clamp(2.35rem,4.6vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
            >
              A Comfortable Stay in the Sacred Hills of{" "}
              <span className="text-gold">Tirumala</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 max-w-[29rem] font-sans text-[0.98rem] leading-[1.7] text-ink/80 sm:text-[1.03rem]"
            >
              Sapthagiri Rest House offers comfortable accommodation for
              pilgrims, families and groups visiting Sri Venkateswara Swamy
              Temple, Tirumala.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <LinkButton href="/rooms" variant="primary" size="lg">
                <span>Explore Our Rooms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href={whatsappUrl}
                external
                variant="outline"
                size="lg"
                className="border-ink/25 bg-ivory/85 backdrop-blur-[2px]"
              >
                <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </LinkButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Information Strip */}
      <div className="container-editorial relative z-20 -mt-1 lg:-mt-9">
        <div className="grid grid-cols-2 divide-x divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface/95 shadow-[0_10px_30px_rgba(37,39,32,0.06)] backdrop-blur-xs lg:grid-cols-4 lg:divide-y-0">
          {infoItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-start gap-2 px-4 py-4 sm:flex-row sm:items-center sm:gap-3.5 sm:px-5 sm:py-5 lg:px-6"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-beige/70 text-gold">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[0.78rem] font-semibold leading-snug text-ink sm:text-[0.83rem]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 font-sans text-[0.72rem] leading-snug text-muted sm:text-[0.78rem]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
