"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiClock, FiMapPin, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineBed } from "react-icons/md";
import { ScrollDepth3D } from "@/components/ui/ScrollDepth3D";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const infoItems = [
  {
    icon: MdOutlineBed,
    title: "Comfortable Accommodation",
    mobileTitle: "Comfortable\nAccommodation",
    detail: "For individuals & families",
    showMobileDetail: false,
  },
  {
    icon: FiMapPin,
    title: "Prime Location",
    mobileTitle: "Prime\nLocation",
    detail: business.shortLocation,
    showMobileDetail: false,
  },
  {
    icon: FiUsers,
    title: "Group Accommodation",
    mobileTitle: "Group\nAccommodation",
    detail: "Ideal for pilgrim groups",
    showMobileDetail: false,
  },
  {
    icon: FiClock,
    title: "Check-in / Check-out",
    mobileTitle: "Check-in /\nCheck-out",
    detail: `${business.checkInTime} – ${business.checkOutTime}`,
    showMobileDetail: true,
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const whatsappUrl = buildWhatsAppUrl();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  const fadeUp3D = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: {
            opacity: 0,
            y: 16,
            rotateX: 7,
            transformPerspective: 1000,
          },
          animate: { opacity: 1, y: 0, rotateX: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      aria-label="Welcome to Sapthagiri Rest House"
      className="relative bg-ivory lg:bg-gradient-to-b lg:from-[#F4EDE0] lg:via-[#F6F1E6] lg:to-ivory pb-6 sm:pb-8 lg:pb-12"
    >
      {/* Main Hero Stage — warm ivory on mobile, Nano Banana emerald + real building + gold gopuram on desktop */}
      <div
        ref={heroRef}
        className="relative overflow-hidden bg-ivory lg:bg-[#0B231A]"
      >
        {/* MOBILE TOP PHOTO with symmetrical gold-trimmed curved ivory bottom wave */}
        <div className="relative h-[208px] w-full overflow-hidden bg-[#0F2B21] sm:h-[258px] lg:hidden">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: parallaxY, scale: parallaxScale }
            }
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src="/images/exterior/sapthagiri-rest-house-exterior.jpg"
              alt="Sapthagiri Rest House building exterior in Balaji Nagar, Tirumala with landscaped garden and tiled walkway"
              fill
              priority
              unoptimized
              className="object-cover object-[50%_68%]"
            />
          </motion.div>

          {/* Symmetrical curved wave sweeping gently around central walkway with bold gold trim */}
          <svg
            viewBox="0 0 430 42"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-[30px] w-full sm:h-[38px]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mobileHeroGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A97D2F" />
                <stop offset="48%" stopColor="#EFD184" />
                <stop offset="100%" stopColor="#BA8F3E" />
              </linearGradient>
            </defs>
            <path
              d="M0,42 L0,20 Q112,38 215,30 Q320,22 430,8 L430,42 Z"
              fill="#F8F6F0"
            />
            <path
              d="M0,20 Q112,38 215,30 Q320,22 430,8"
              fill="none"
              stroke="url(#mobileHeroGold)"
              strokeWidth="4.5"
            />
          </svg>
        </div>

        {/* DESKTOP FULL-BLEED NANO BANANA HERO CANVAS (real building + emerald blend + gold gopuram etching) */}
        <div
          className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
          aria-hidden="true"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: parallaxY, scale: parallaxScale }
            }
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src="/images/hero/desktop-hero-canvas.jpg"
              alt="Sapthagiri Rest House exterior in Balaji Nagar, Tirumala seamlessly blended into a royal emerald backdrop with golden temple gopuram etching"
              fill
              priority
              unoptimized
              className="object-cover object-[50%_54%]"
            />
          </motion.div>
        </div>

        {/* Smooth left-side emerald contrast scrim restricted to text zone so bottom-left gold gopuram stays vibrant */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,29,21,0.92) 0%, rgba(8,29,21,0.82) 32%, rgba(8,29,21,0.4) 44%, rgba(8,29,21,0) 56%)",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 64%, transparent 84%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 64%, transparent 84%)",
          }}
          aria-hidden="true"
        />

        {/* DESKTOP SCULPTED DOUBLE CURVED WAVE + GLEAMING GOLD RIBBON */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-[8] hidden h-[86px] w-full lg:block xl:h-[98px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="desktopHeroGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#AD8030" />
              <stop offset="30%" stopColor="#F0D284" />
              <stop offset="68%" stopColor="#C89E4A" />
              <stop offset="100%" stopColor="#F2D78E" />
            </linearGradient>
            <linearGradient id="desktopWaveBase" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F6F1E6" />
              <stop offset="100%" stopColor="#F4EDE0" />
            </linearGradient>
          </defs>
          {/* Secondary champagne ribbon crest */}
          <path
            d="M0,120 L0,86 Q275,112 520,66 Q825,12 1140,48 Q1315,68 1440,24 L1440,120 Z"
            fill="#EDE3CE"
            fillOpacity="0.65"
          />
          {/* Primary wave base matching the champagne silk strip behind floating bar */}
          <path
            d="M0,120 L0,92 Q285,118 545,74 Q845,26 1165,58 Q1330,74 1440,30 L1440,120 Z"
            fill="url(#desktopWaveBase)"
          />
          {/* Gleaming gold accent ribbon tracing the wave */}
          <path
            d="M0,92 Q285,118 545,74 Q845,26 1165,58 Q1330,74 1440,30"
            fill="none"
            stroke="url(#desktopHeroGoldWave)"
            strokeWidth="4.5"
          />
        </svg>

        {/* Single Semantic Content Block (emerald desktop / ivory mobile) */}
        <div className="container-editorial relative z-10 flex items-start pt-3.5 pb-2 sm:pt-5 lg:min-h-[615px] lg:pt-12 lg:pb-44 xl:min-h-[670px] xl:pt-14 xl:pb-48">
          <div className="perspective-1100 w-full max-w-xl lg:max-w-[27rem] xl:max-w-[29.5rem]">
            {/* Eyebrow */}
            <motion.div
              {...fadeUp3D(0)}
              className="mb-2.5 flex items-center justify-center gap-3 sm:mb-3 lg:mb-4 lg:justify-start"
            >
              <span
                className="h-px w-6 bg-[#C9A14E] lg:w-8 lg:bg-[#D9B96B]/85"
                aria-hidden="true"
              />
              <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.21em] text-muted sm:text-[0.7rem] lg:text-[0.73rem] lg:font-medium lg:tracking-[0.24em] lg:text-[#EFECE4]/92">
                Tirumala, Andhra Pradesh
              </span>
              <span
                className="h-px w-6 bg-[#C9A14E] lg:w-8 lg:bg-[#D9B96B]/85"
                aria-hidden="true"
              />
            </motion.div>

            {/* Single Semantic H1 with authentic Bold Italic Cormorant Garamond */}
            <motion.h1
              {...fadeUp3D(0.08)}
              className="font-serif text-[1.95rem] font-bold leading-[1.06] tracking-[-0.02em] text-ink sm:text-[2.4rem] lg:text-[clamp(2.55rem,3.6vw,3.55rem)] lg:text-[#FAF8F2]"
            >
              <span className="block">A Comfortable Stay</span>
              <span className="block">in the Sacred Hills of</span>
              <span className="mt-0.5 block font-bold italic text-[1.16em] leading-[0.98] text-[#B4873B] lg:bg-gradient-to-r lg:from-[#E4BD64] lg:via-[#F7DD95] lg:to-[#C89B42] lg:bg-clip-text lg:text-transparent">
                Tirumala
              </span>
            </motion.h1>

            {/* Tapered calligraphic gold crescent swoosh under Tirumala (desktop) */}
            <motion.svg
              {...fadeUp3D(0.12)}
              viewBox="0 0 260 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mt-2 hidden h-[16px] w-[235px] lg:block"
            >
              <defs>
                <linearGradient id="tirumalaCrescent" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C59942" stopOpacity="0.2" />
                  <stop offset="28%" stopColor="#E6C26C" />
                  <stop offset="58%" stopColor="#F4D98E" />
                  <stop offset="100%" stopColor="#C99D46" stopOpacity="0.15" />
                </linearGradient>
              </defs>
              <path
                d="M2 10.2C48 15.8 118 14.5 190 9.6C222 7.5 244 8.2 258 9.2C232 6.8 198 6.4 156 8.2C94 10.8 40 9.8 2 10.2Z"
                fill="url(#tirumalaCrescent)"
              />
            </motion.svg>

            {/* Description */}
            <motion.p
              {...fadeUp3D(0.16)}
              className="mt-2.5 max-w-[26rem] font-sans text-[0.83rem] leading-[1.56] text-ink/80 sm:mt-3 sm:text-[0.93rem] lg:mt-4 lg:max-w-[22.5rem] lg:text-[0.9rem] lg:leading-[1.65] lg:text-[#F0ECE2]/92 xl:max-w-[24.5rem] xl:text-[0.93rem]"
            >
              Sapthagiri Rest House offers comfortable accommodation for
              pilgrims, families and groups visiting Sri Venkateswara Swamy
              Temple, Tirumala.
            </motion.p>

            {/* Dual Pill CTAs (crisp 2D opacity+y entrance so button text stays razor-sharp on all GPUs) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:items-center lg:mt-7 lg:gap-3.5"
            >
              <Link
                href="/rooms"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#F6E2A5]/65 bg-gradient-to-b from-[#EBD082] via-[#D8B259] to-[#C6983F] px-6 py-2.5 font-sans text-[0.88rem] font-semibold text-[#151F18] shadow-[0_8px_22px_rgba(204,160,74,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C87A] sm:w-auto lg:min-h-[48px] lg:px-6 lg:text-[0.9rem]"
              >
                <MdOutlineBed className="h-[18px] w-[18px] lg:h-[19px] lg:w-[19px]" aria-hidden="true" />
                <span>Explore Our Rooms</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "hero_cta" })
                }
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#294735]/45 bg-white px-6 py-2.5 font-sans text-[0.88rem] font-medium text-ink shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-forest hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C87A] sm:w-auto lg:min-h-[48px] lg:border-[#D9B96B]/85 lg:bg-[#0C271D]/72 lg:px-6 lg:text-[0.9rem] lg:text-[#FAF8F2] lg:hover:border-[#F0D589] lg:hover:bg-[#163A2C]"
              >
                <FaWhatsapp
                  className="h-[17px] w-[17px] text-[#294735] lg:h-[18px] lg:w-[18px] lg:text-[#FAF8F2]"
                  aria-hidden="true"
                />
                <span>Enquire on WhatsApp</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle bottom-left gold silk contour curve peeking beneath floating bar on desktop */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] hidden h-[42px] w-full lg:block"
        aria-hidden="true"
      >
        <path
          d="M0,18 Q180,46 420,28 Q780,2 1180,34 Q1340,46 1440,22"
          fill="none"
          stroke="#C89E4A"
          strokeWidth="2.4"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Floating Information Bar — compact 2×2 card above the fold on mobile, pure white 4-column bar on desktop */}
      <div className="container-editorial relative z-20 mt-4 lg:-mt-[42px] xl:-mt-[46px]">
        <ScrollDepth3D variant="floating-strip">
          <div className="grid grid-cols-2 divide-x divide-y divide-[#E7DFCE] overflow-hidden rounded-2xl border border-[#E7DFCE] bg-[#FAF8F3] shadow-[0_6px_20px_rgba(37,39,32,0.05)] lg:grid-cols-4 lg:divide-y-0 lg:rounded-[20px] lg:border-[#EAE2D2] lg:bg-white/98 lg:shadow-[0_20px_50px_rgba(12,34,25,0.15)]">
            {infoItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-2 px-2.5 py-3 sm:gap-3.5 sm:px-5 sm:py-4 lg:gap-3 lg:px-5 lg:py-5 xl:gap-3.5 xl:px-6"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1E9D8] text-[#294735] sm:h-10 sm:w-10 sm:rounded-xl lg:h-11 lg:w-11">
                    <Icon
                      className="h-4 w-4 sm:h-[19px] sm:w-[19px] lg:h-5 lg:w-5"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-[0.69rem] font-semibold leading-[1.22] text-ink sm:text-[0.82rem] lg:hidden">
                      {item.mobileTitle.split("\n").map((line, i) => (
                        <span key={line} className={i > 0 ? "block" : undefined}>
                          {line}
                        </span>
                      ))}
                    </p>
                    <p className="hidden font-sans text-[0.8rem] font-semibold leading-snug text-ink lg:block xl:text-[0.86rem]">
                      {item.title}
                    </p>
                    <p
                      className={
                        item.showMobileDetail
                          ? "mt-0.5 whitespace-nowrap font-sans text-[0.62rem] leading-snug text-muted sm:text-[0.76rem] lg:text-[0.74rem] xl:text-[0.78rem]"
                          : "mt-0.5 hidden font-sans text-[0.74rem] leading-snug text-muted lg:block xl:text-[0.78rem]"
                      }
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollDepth3D>
      </div>
    </section>
  );
}
