"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { homepageFaqs } from "@/data/faqs";
import { Reveal } from "@/components/ui/Reveal";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(homepageFaqs[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Common Queries
              </span>
              <span className="h-px w-7 bg-gold/70" aria-hidden="true" />
            </div>
            <h2
              id="faq-heading"
              className="font-serif text-[clamp(2rem,3.4vw,2.65rem)] font-semibold leading-[1.12] text-ink"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3.5 max-w-xs font-sans text-[0.94rem] leading-[1.68] text-muted">
              Find clear answers to common queries about location, check-in
              timings, and stay enquiries.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {homepageFaqs.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-forest"
                      >
                        <span className="font-serif text-[1.2rem] font-semibold leading-snug text-ink sm:text-[1.3rem]">
                          {item.question}
                        </span>
                        <span
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-gold transition-colors"
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 font-sans text-[0.93rem] leading-[1.7] text-muted">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
