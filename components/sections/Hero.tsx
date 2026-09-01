"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import StatBadge from "@/components/ui/StatBadge";
import Icon from "@/components/ui/Icon";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero text-white px-margin-mobile md:px-gutter pt-16 pb-24 md:pt-24 md:pb-32">
      {/* Grille lumineuse */}
      <div className="absolute inset-0 bg-grid-light" />

      {/* Blobs flottants en dégradé */}
      <div
        className="absolute rounded-full pointer-events-none animate-float"
        style={{
          width: 420,
          height: 420,
          top: -120,
          right: -100,
          background: "radial-gradient(circle at 40% 40%, #3b82f6, transparent 70%)",
          opacity: 0.35,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none animate-float-alt"
        style={{
          width: 320,
          height: 320,
          bottom: -100,
          left: -80,
          background: "radial-gradient(circle at 60% 60%, #60a5fa, transparent 70%)",
          opacity: 0.25,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none animate-float-slow"
        style={{
          width: 200,
          height: 200,
          top: "42%",
          left: "8%",
          background: "radial-gradient(circle, #93c5fd, transparent 70%)",
          opacity: 0.18,
        }}
      />

      {/* Scène 3D WebGL */}
      <HeroScene />

      <div className="relative z-10 max-w-container-max mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 glass-dark rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] text-blue-100 mb-10"
        >
          <span className="text-white font-bold">N°1</span>
          <span>Plateforme e-learning professionnelle</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight">
              Apprenez.
              <br />
              Évoluez.
              <br />
              <span className="gradient-text">Réussissez.</span>
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <p className="text-base md:text-lg text-blue-100/90 mb-8 max-w-md">
              Découvrez Solutech, notre école de formation professionnelle.
              Explorez nos cours, notre pédagogie et notre communauté
              d&apos;experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button href="#courses" variant="inverse" size="lg">
                Découvrir les cours
                <Icon name="arrow-right" className="w-4 h-4" />
              </Button>
              <Button href="#instructors" variant="secondary" size="lg" className="!text-white !bg-white/10 hover:!bg-white/20 border border-white/20">
                <Icon name="play" className="w-4 h-4" />
                Voir la démo
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
        >
          <motion.div
            whileHover={{ scale: 1.015, rotateX: 2, rotateY: -2 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="lg:col-span-8 relative rounded-3xl aspect-[4/3] md:aspect-[16/9] overflow-hidden shadow-glow-lg ring-1 ring-white/20 perspective-1000"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvl7XHzrtyUqQjq4GOIfDi-MVVADfSWfjrgfiNr2FPbFzqP-56oDNeqb3oKFilfmVJGI5uuStjX2vm7JDdpopMN-orb92UkwOqea8Ymf5JY3jMPke8lmv69WoFyyeh6ZlP6IE5QdmkvgsrE2rp5Cc3fbphvDGfwc1VN1esKdsX95KhTrvqRBQR_YHzN4r5NSxvsejdUNbeQJGPgxB4cT-C9R_r2eSmy5cMavC3zL8_vOLt9hAwgJ2jHw"
              alt="Une professionnelle souriante tenant un ordinateur portable dans un environnement éducatif moderne et lumineux."
              fill
              priority
              sizes="(min-width: 1024px) 800px, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
          </motion.div>
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-4 lg:mt-6">
            <StatBadge
              icon="book"
              label="Cours en ligne"
              value="50+ Modules"
              className="flex-1"
            />
            <StatBadge
              icon="users"
              label="Étudiants"
              value="10k+ Membres"
              className="flex-1"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
