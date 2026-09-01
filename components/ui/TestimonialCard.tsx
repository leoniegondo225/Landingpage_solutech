"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import type { Testimonial } from "@/lib/types";

export default function TestimonialCard({
  testimonial,
  className = "",
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5 }}
      className={`rounded-2xl bg-white border border-outline-variant/30 shadow-glass hover:shadow-glow p-8 flex flex-col transition-shadow duration-300 ${className}`}
    >
      <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center text-white mb-6 shadow-glow">
        <Icon name="quote" className="w-5 h-5" />
      </div>
      <p className="text-base text-ink mb-8 leading-relaxed grow">
        {testimonial.quote}
      </p>
      <div className="flex items-center gap-4 pt-6 border-t border-outline-variant/30">
        <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-primary/20 relative shrink-0">
          <Image
            src={testimonial.avatarUrl}
            alt={testimonial.avatarAlt}
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="font-display font-bold text-ink text-sm">{testimonial.name}</h4>
          <p className="text-[11px] uppercase tracking-wide text-muted">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
