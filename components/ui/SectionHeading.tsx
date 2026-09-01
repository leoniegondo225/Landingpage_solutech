"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col mb-16 gap-5 ${alignment}`}
    >
      {index || eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-1.5 text-xs uppercase tracking-[0.15em] text-primary font-semibold w-fit">
          {index ? <span className="w-1.5 h-1.5 rounded-full bg-gradient-primary" /> : null}
          {eyebrow ?? index}
        </div>
      ) : null}
      <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-ink max-w-2xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base text-muted max-w-xl">{description}</p>
      ) : null}
    </motion.div>
  );
}
