"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export function AboutHero() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);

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
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-ivory"
    >
      <div
        ref={heroRef}
        className="relative overflow-hidden bg-ivory lg:bg-[#0B231A]"
      >
        {/* MOBILE TOP PHOTO with symmetrical concave gold-trimmed ivory wave */}
        <div className="relative h-[218px] w-full overflow-hidden bg-[#0F2B21] sm:h-[270px] lg:hidden">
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
              className="object-cover object-[50%_62%]"
            />
          </motion.div>

          {/* Symmetrical concave U-curve dipping smoothly under central walkway */}
          <svg
            viewBox="0 0 430 44"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-[32px] w-full sm:h-[40px]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="aboutMobileWaveGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#AD8030" />
                <stop offset="50%" stopColor="#EDD083" />
                <stop offset="100%" stopColor="#BA8E3C" />
              </linearGradient>
            </defs>
            <path
              d="M0,44 L0,10 Q215,50 430,10 L430,44 Z"
              fill="#F8F6F0"
            />
            <path
              d="M0,10 Q215,50 430,10"
              fill="none"
              stroke="url(#aboutMobileWaveGold)"
              strokeWidth="4.5"
            />
          </svg>
        </div>

        {/* DESKTOP FULL-BLEED NANO BANANA ABOUT HERO CANVAS */}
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
              src="/images/hero/about-hero-canvas.jpg"
              alt="Sapthagiri Rest House building in Balaji Nagar, Tirumala seamlessly blended into a royal emerald backdrop with golden Tirumala temple gopuram etching"
              fill
              priority
              unoptimized
              className="object-cover object-[50%_72%]"
            />
          </motion.div>
        </div>

        {/* Gentle text-zone emerald scrim (leaves top-left sunlit foliage and bottom-left gold gopuram fully bright) */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(9,32,23,0.48) 0%, rgba(9,32,23,0.42) 30%, rgba(9,32,23,0.16) 42%, rgba(9,32,23,0) 52%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 66%, transparent 82%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 66%, transparent 82%)",
          }}
          aria-hidden="true"
        />

        {/* DESKTOP ASYMMETRICAL SWEEPING IVORY WAVE + THICK GLEAMING GOLD RIBBON */}
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-[8] hidden h-[76px] w-full lg:block xl:h-[90px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aboutDesktopWaveGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B68938" />
              <stop offset="28%" stopColor="#F1D384" />
              <stop offset="68%" stopColor="#C79B45" />
              <stop offset="100%" stopColor="#F0D48A" />
            </linearGradient>
          </defs>
          <path
            d="M0,100 L0,82 Q150,74 340,84 Q660,100 990,78 Q1235,62 1440,14 L1440,100 Z"
            fill="#F8F6F0"
          />
          <path
            d="M0,82 Q150,74 340,84 Q660,100 990,78 Q1235,62 1440,14"
            fill="none"
            stroke="url(#aboutDesktopWaveGold)"
            strokeWidth="6"
          />
        </svg>

        {/* Single Semantic Content Block */}
        <div className="container-editorial relative z-10 flex items-start pt-4 pb-6 sm:pt-6 lg:min-h-[600px] lg:pt-14 lg:pb-44 xl:min-h-[690px] xl:pt-16 xl:pb-52">
          <div className="perspective-1100 w-full max-w-md lg:max-w-[26rem] xl:max-w-[28.5rem]">
            {/* Eyebrow */}
            <motion.div
              {...fadeUp3D(0)}
              className="mb-3 flex items-center justify-center gap-3 lg:mb-4 lg:justify-start"
            >
              <span
                className="h-px w-6 bg-[#C9A14E] lg:w-8 lg:bg-[#D9B96B]/85"
                aria-hidden="true"
              />
              <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted lg:text-[0.74rem] lg:font-medium lg:tracking-[0.28em] lg:text-[#EFECE4]/92">
                About Us
              </span>
              <span
                className="h-px w-6 bg-[#C9A14E] lg:w-8 lg:bg-[#D9B96B]/85"
                aria-hidden="true"
              />
            </motion.div>

            {/* Primary H1 — Upright Bold Serif on all 3 lines */}
            <motion.h1
              id="about-hero-heading"
              {...fadeUp3D(0.08)}
              className="font-serif text-[2.2rem] font-bold leading-[1.03] tracking-[-0.02em] text-[#182019] sm:text-[2.6rem] lg:text-[clamp(3rem,4.15vw,3.95rem)] lg:leading-[1.06] lg:text-[#FAF8F2]"
            >
              <span className="block">Welcome to</span>
              <span className="block">Sapthagiri</span>
              <span className="block text-[#9D732A] lg:bg-gradient-to-r lg:from-[#E4BD64] lg:via-[#F7DD95] lg:to-[#C89B42] lg:bg-clip-text lg:text-transparent">
                Rest House
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              {...fadeUp3D(0.16)}
              className="mt-3 max-w-[22.5rem] font-sans text-[0.88rem] leading-[1.64] text-ink/82 sm:text-[0.95rem] lg:mt-4 lg:max-w-[20.5rem] lg:text-[0.92rem] lg:leading-[1.68] lg:text-[#F0ECE2]/92 xl:max-w-[22.5rem] xl:text-[0.95rem]"
            >
              A comfortable and convenient accommodation for pilgrims, families
              and groups visiting the sacred hills of Tirumala.
            </motion.p>

            {/* CTA Pill — crisp 2D opacity+y entrance for razor-sharp GPU text */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 mt-5 lg:mt-7"
            >
              <a
                href="#our-story"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#133827] px-9 py-2.5 font-sans text-[0.9rem] font-semibold text-[#FAF8F2] shadow-[0_8px_20px_rgba(19,56,39,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-deep-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:min-h-[48px] lg:border lg:border-[#F8E7B2]/70 lg:bg-gradient-to-b lg:from-[#F0D384] lg:via-[#E1B95C] lg:to-[#CC9E43] lg:px-8 lg:text-[0.92rem] lg:text-[#152018] lg:shadow-[0_10px_24px_rgba(225,185,92,0.3)] lg:hover:brightness-105"
              >
                <span>Our Story</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Mobile-only ornate Nano Banana antique-gold Tirumala Temple Gopuram etching (transparent PNG) */}
            <div
              className="pointer-events-none -mx-5 mt-5 overflow-hidden lg:hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
              aria-hidden="true"
            >
              <Image
                src="/images/hero/tirumala-gopuram-etching.png"
                alt=""
                width={1344}
                height={756}
                unoptimized
                className="mx-auto h-auto w-full max-w-[390px] object-contain opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
