"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import {
  MdOutlineApartment,
  MdOutlineBathtub,
  MdOutlineBed,
  MdOutlineChair,
  MdOutlineLandscape,
} from "react-icons/md";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { galleryItems } from "@/data/gallery";
import { cn } from "@/lib/utils";
import type { GalleryCategory, GalleryItem } from "@/types";

interface FilterDef {
  id: GalleryCategory;
  label: string;
  icon: IconType | null;
}

const filters: FilterDef[] = [
  { id: "All", label: "All Photos", icon: null },
  { id: "Rooms", label: "Rooms", icon: MdOutlineBed },
  { id: "Property", label: "Property", icon: MdOutlineApartment },
  { id: "Bathrooms", label: "Bathrooms", icon: MdOutlineBathtub },
  { id: "Interiors", label: "Interiors", icon: MdOutlineChair },
  { id: "Surroundings", label: "Surroundings", icon: MdOutlineLandscape },
];

const spanClassMap: Record<GalleryItem["gridSpan"], string> = {
  "col-4": "lg:col-span-4",
  "col-2": "lg:col-span-2",
  "col-3": "lg:col-span-3",
};

export function GalleryBrowser() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.categories.includes(activeCategory));

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setActiveIndex(null);
  };

  const activeItem =
    activeIndex !== null && activeIndex < visibleItems.length
      ? visibleItems[activeIndex]
      : null;

  const isEditorialAll = activeCategory === "All";

  return (
    <section
      aria-label="Property photo gallery"
      className="bg-ivory pt-8 pb-12 sm:pt-10 sm:pb-14"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Browse Spaces"
          title="Explore Our Property Photographs"
          description="Filter real photographs of rooms, property exterior, bathrooms, interiors, and surroundings in Tirumala."
          align="center"
          showHairlines
          className="mb-8"
        />

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter gallery photos by category"
          className="mb-8 flex flex-wrap items-center justify-center gap-2.5 sm:mb-10 sm:gap-3"
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeCategory === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(filter.id)}
                className={cn(
                  "inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 font-sans text-[0.83rem] font-medium transition-all duration-200 sm:px-5",
                  isActive
                    ? "border-deep-green bg-deep-green text-ivory shadow-[0_4px_14px_rgba(25,55,40,0.2)]"
                    : "border-border bg-surface text-ink hover:border-gold/80 hover:bg-beige/40"
                )}
              >
                {Icon && (
                  <Icon
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                )}
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial 12-column grid for All Photos (4-4-4 / 4-2-2-4 / 3-3-3-3) */}
        <div
          className={cn(
            "grid gap-3.5 sm:gap-4",
            isEditorialAll
              ? "grid-cols-2 lg:grid-cols-12"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {visibleItems.map((item, idx) => {
            const heightClass = isEditorialAll
              ? idx < 3
                ? "aspect-[4/3] lg:aspect-auto lg:h-[260px] xl:h-[280px]"
                : idx < 7
                  ? "aspect-[4/3] lg:aspect-auto lg:h-[235px] xl:h-[250px]"
                  : "aspect-[4/3] lg:aspect-auto lg:h-[205px] xl:h-[220px]"
              : "aspect-[4/3]";

            return (
              <TiltCard3D
                key={`${activeCategory}-${item.id}`}
                maxTilt={5.5}
                className={cn(
                  isEditorialAll && spanClassMap[item.gridSpan],
                  isEditorialAll && idx === 0 && "col-span-2 lg:col-span-4"
                )}
              >
              <motion.button
                type="button"
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.3,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.25),
                }}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open full view: ${item.caption}`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-xl border border-border/80 bg-beige text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                  heightClass
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  quality={90}
                  sizes={
                    isEditorialAll
                      ? item.gridSpan === "col-2"
                        ? "(max-width: 1023px) 50vw, 28vw"
                        : item.gridSpan === "col-3"
                          ? "(max-width: 1023px) 50vw, 33vw"
                          : "(max-width: 1023px) 100vw, 36vw"
                      : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  }
                  className={cn(
                    "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]",
                    item.objectPosition
                  )}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="truncate font-serif text-[1rem] font-medium drop-shadow-xs">
                    {item.caption}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ivory/90 text-ink">
                    <FiMaximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
              </TiltCard3D>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox with Keyboard & Touch Swipe */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={handleClose}
              className="absolute inset-0 bg-ink/90"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartX.current;
                const endX = e.changedTouches[0]?.clientX ?? null;
                if (startX !== null && endX !== null) {
                  const delta = endX - startX;
                  if (delta > 45) handlePrev();
                  if (delta < -45) handleNext();
                }
                touchStartX.current = null;
              }}
              className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-ivory/15 bg-ink shadow-2xl"
            >
              <div className="relative h-[58vh] max-h-[580px] min-h-[260px] w-full bg-ink">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 95vw, 896px"
                  className="object-contain"
                />
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close photograph viewer"
                  className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/80 text-ivory transition-colors hover:bg-forest"
                >
                  <FiX className="h-5 w-5" aria-hidden="true" />
                </button>
                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photograph"
                      className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/80 text-ivory transition-colors hover:bg-forest"
                    >
                      <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photograph"
                      className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/80 text-ivory transition-colors hover:bg-forest"
                    >
                      <FiChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-ivory/10 bg-ink px-5 py-3.5 text-ivory">
                <div>
                  <p className="font-serif text-lg font-medium leading-tight">
                    {activeItem.caption}
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-ivory/65">
                    {activeItem.categories.join(" · ")}
                  </p>
                </div>
                <span className="shrink-0 font-sans text-xs text-ivory/65">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
