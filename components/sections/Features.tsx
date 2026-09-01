"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon, { type IconName } from "@/components/ui/Icon";
import { features } from "@/lib/data/nav";

export default function Features() {
  return (
    <section className="py-section-padding px-margin-mobile md:px-gutter bg-background">
      <div className="max-w-container-max mx-auto">
        <SectionHeading
          index="01"
          eyebrow="Pourquoi Solutech"
          title="Une pédagogie pensée pour votre progression réelle."
          description="Une expérience d'apprentissage centrée sur l'utilisateur pour une croissance professionnelle optimale."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1000">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4, scale: 1.02 }}
              className="group relative p-8 rounded-2xl bg-white shadow-glass border border-outline-variant/30 hover:shadow-glow transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="text-xs font-semibold text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center text-white shadow-glow group-hover:scale-110 transition-transform">
                  <Icon name={feature.icon as IconName} className="w-6 h-6" />
                </div>
              </div>
              <h3 className="font-display text-xl font-bold text-ink mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
