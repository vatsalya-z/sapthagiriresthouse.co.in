"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { homepageGalleryItems as galleryItems } from "@/data/gallery";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryPreview() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length
    );
  }, []);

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

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  return (
    <section
      aria-labelledby="gallery-preview-heading"
      className="border-t border-border/80 bg-beige py-16 sm:py-20 lg:py-24"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Real Photographs
              </span>
              <span className="h-px w-7 bg-gold/70" aria-hidden="true" />
            </div>
            <h2
              id="gallery-preview-heading"
              className="font-serif text-[clamp(2rem,3.4vw,2.65rem)] font-semibold leading-[1.12] text-ink"
            >
              Our Gallery
            </h2>
            <p className="mt-3 max-w-sm font-sans text-[0.95rem] leading-[1.68] text-muted">
              Take a look at our rooms, facilities and property through real
              photographs.
            </p>
            <div className="mt-6">
              <LinkButton href="/gallery" variant="outline" size="md">
                <span>View Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:col-span-8">
            {galleryItems.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-ivory text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  aria-label={`View larger photograph: ${item.caption}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    quality={90}
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 24vw"
                    className={
                      item.objectPosition
                        ? `object-cover ${item.objectPosition} transition-transform duration-500 ease-out group-hover:scale-105`
                        : "object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    }
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/25" />
                  <span
                    className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-ink opacity-0 shadow-xs transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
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
              className="absolute inset-0 bg-ink/85 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-ivory/15 bg-ink shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-ink">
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
                  className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-ivory transition-colors hover:bg-forest"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory transition-colors hover:bg-forest"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory transition-colors hover:bg-forest"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-ivory/10 bg-ink px-5 py-3.5 text-ivory">
                <div>
                  <p className="font-serif text-lg font-medium">{activeItem.caption}</p>
                  <p className="font-sans text-xs text-ivory/65">{activeItem.category}</p>
                </div>
                <span className="font-sans text-xs text-ivory/65">
                  {activeIndex + 1} / {galleryItems.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
