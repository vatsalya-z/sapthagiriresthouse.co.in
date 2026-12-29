"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { roomsFaqs } from "@/data/faqs";
import { Reveal } from "@/components/ui/Reveal";

export function RoomsFAQ() {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      aria-labelledby="rooms-faq-heading"
      className="relative overflow-hidden bg-ivory py-14 sm:py-18 lg:py-20"
    >
      {/* Subtle architectural Tirumala gopuram line-art watermark on bottom-left */}
      <svg
        viewBox="0 0 220 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[240px] w-auto text-gold opacity-[0.18] lg:block"
      >
        <path
          d="M84 42V28M104 38V20M124 42V28M104 16L104 20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M72 58C72 47 82 40 94 40H114C126 40 136 47 136 58H72Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="M58 92L72 58H136L150 92H58Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M46 130L58 92H150L162 130H46Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M32 172L46 130H162L176 172H32Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M18 220L32 172H176L190 220H18Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M0 220H212" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M90 220V182C90 174 96 168 104 168C112 168 118 174 118 182V220"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M104 58V92M86 92V130M122 92V130M72 130V172M136 130V172"
          stroke="currentColor"
          strokeWidth="1.1"
          opacity="0.7"
        />
        <path
          d="M0 242C45 232 95 236 140 245C170 250 195 244 220 238"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.7"
        />
      </svg>

      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4 lg:pl-8">
            <h2
              id="rooms-faq-heading"
              className="font-serif text-[clamp(2rem,3.2vw,2.65rem)] font-semibold leading-[1.1] text-ink"
            >
              Frequently
              <span className="block">Asked Questions</span>
            </h2>
            <p className="mt-3 max-w-xs font-sans text-[0.94rem] leading-[1.68] text-muted">
              Find quick answers to common questions about our rooms and
              accommodation.
            </p>
          </Reveal>

          <div className="space-y-3 lg:col-span-8">
            {roomsFaqs.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_2px_10px_rgba(37,39,32,0.03)] transition-colors hover:border-gold/60"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="font-sans text-[0.96rem] font-semibold leading-snug text-ink">
                        {item.question}
                      </span>
                      <span
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-ink/70"
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-forest" />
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
                          duration: prefersReducedMotion ? 0 : 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border/60 px-5 pt-3.5 pb-4 font-sans text-[0.92rem] leading-[1.7] text-muted sm:px-6">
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
    </section>
  );
}
