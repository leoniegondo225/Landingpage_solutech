"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

const bullets = [
  "Des formateurs experts dans leur domaine",
  "Un accompagnement pédagogique personnalisé",
  "Une communauté d'apprenants engagés",
];

export default function InstructorCta() {
  return (
    <section id="instructors" className="px-margin-mobile md:px-gutter py-section-padding scroll-mt-20">
      <div className="max-w-container-max mx-auto rounded-3xl overflow-hidden shadow-glow-lg flex flex-col lg:flex-row">
        <div className="relative overflow-hidden lg:w-1/2 bg-gradient-hero text-white p-8 md:p-16 flex flex-col justify-center">
          <div className="absolute inset-0 bg-grid-light" />
          <div
            className="absolute rounded-full pointer-events-none animate-float"
            style={{
              width: 260,
              height: 260,
              top: -80,
              right: -60,
              background: "radial-gradient(circle, #3b82f6, transparent 70%)",
              opacity: 0.3,
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs uppercase tracking-[0.15em] text-blue-100 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              03 — Formateurs
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
              Une équipe de formateurs certifiés
            </h2>
            <p className="text-blue-100/80 mb-8 max-w-md">
              Solutech réunit des professionnels reconnus pour transmettre un
              savoir-faire concret et directement applicable en entreprise.
            </p>
            <ul className="space-y-4">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <Icon name="check" className="w-3.5 h-3.5 text-white" />
                  </span>
                  <span className="text-sm">{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <div className="lg:w-1/2 relative min-h-[320px] lg:min-h-[420px]">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmMzMT71nDOhsR3SrYCxt0BnUhP1Vx0zJpabeWzfLrsjo1sa9g-w3SqZnWdugqx0spQGwJWI_qT4JjXDZC3Jr0VRkbIXndHEYFnrw3g1PcsUK5IbUuBYagqnzi78GHMPcvqCaLm1VjuLympkG4LFLvmJgraVeLp6KVd8y-twoHaARibZJRIW33n9RIl0c4fcjHs7LrXmJgy-1XkyNsuxdGoO0n6HPG-Rl6bfn2pQL1JEr7AFnvV7CBYQ"
            alt="Un formateur professionnel se tenant devant un tableau blanc dans une salle de classe moderne et lumineuse."
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
