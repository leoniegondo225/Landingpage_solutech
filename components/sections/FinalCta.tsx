"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero text-white py-section-padding px-margin-mobile md:px-gutter">
      <div className="absolute inset-0 bg-grid-light" />
      <div
        className="absolute rounded-full pointer-events-none animate-float"
        style={{
          width: 500,
          height: 500,
          top: -200,
          right: -150,
          background: "radial-gradient(circle, #3b82f6, transparent 70%)",
          opacity: 0.3,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none animate-float-alt"
        style={{
          width: 300,
          height: 300,
          bottom: -140,
          left: -100,
          background: "radial-gradient(circle, #60a5fa, transparent 70%)",
          opacity: 0.25,
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-container-max mx-auto flex flex-col items-start gap-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-blue-100">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          06 — Prêt à commencer
        </div>
        <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-[0.95] max-w-3xl">
          Envie d&apos;en savoir plus sur <span className="gradient-text">Solutech</span> ?
        </h2>
        <p className="text-blue-100/80 max-w-xl text-base md:text-lg">
          Parcourez nos formations et découvrez comment notre école accompagne
          ses étudiants vers la réussite.
        </p>
        <Button href="#courses" variant="inverse" size="lg">
          Explorer les cours
          <Icon name="arrow-right" className="w-4 h-4" />
        </Button>
      </motion.div>
    </section>
  );
}
