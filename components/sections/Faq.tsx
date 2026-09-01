"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqItems } from "@/lib/data/faq";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-section-padding px-margin-mobile md:px-gutter bg-surface-dim scroll-mt-20"
    >
      <div className="max-w-container-max mx-auto">
        <SectionHeading
          index="05"
          eyebrow="FAQ"
          title="Questions fréquemment posées"
          description="Tout ce que vous devez savoir sur nos cours et notre pédagogie."
        />
        <div className="max-w-3xl flex flex-col gap-3">
          {faqItems.map((item, index) => {
            const isOpen = index === openIndex;
            return (
              <div
                key={item.question}
                className={`rounded-2xl bg-white border transition-colors duration-300 ${
                  isOpen ? "border-primary/30 shadow-glow" : "border-outline-variant/30 shadow-glass"
                }`}
              >
                <button
                  type="button"
                  className="w-full flex items-center gap-5 px-6 py-5 text-left group"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="text-xs font-semibold text-muted shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display font-bold text-ink text-base md:text-lg grow group-hover:text-primary transition-colors">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? "bg-gradient-primary text-white" : "bg-primary/8 text-primary"
                    }`}
                  >
                    <Icon name="plus" className="w-4 h-4" />
                  </motion.span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pl-16 pb-6 text-sm text-muted max-w-xl">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
