"use client";

import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { FAQItem } from "@/types";

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenId?: string | null;
}

export function FAQAccordion({ items, defaultOpenId = null }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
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
                className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className="font-sans text-[0.95rem] font-semibold leading-snug text-ink">
                  {item.question}
                </span>
                <span
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-ink/70"
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <FiMinus className="h-4 w-4 text-forest" />
                  ) : (
                    <FiPlus className="h-4 w-4" />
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
  );
}
