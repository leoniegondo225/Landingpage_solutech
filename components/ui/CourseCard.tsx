"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import type { Course } from "@/lib/types";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <motion.div whileHover={{ y: -8, scale: 1.015 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
      <Link
        href="#courses"
        aria-label={`Voir le cours ${course.title}`}
        className="group block rounded-2xl bg-white border border-outline-variant/30 shadow-glass hover:shadow-glow-lg transition-shadow duration-300 overflow-hidden"
      >
        <div className="h-56 relative overflow-hidden">
          <Image
            src={course.imageUrl}
            alt={course.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 90vw"
            className="object-cover transition-all duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 rounded-full bg-gradient-primary text-white px-3 py-1.5 text-[11px] uppercase tracking-wider font-semibold shadow-glow">
            {course.category}
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4 text-[11px] uppercase tracking-wider text-muted font-medium">
            <span className="flex items-center gap-1.5 text-amber-500">
              <Icon name="star" className="w-3.5 h-3.5" />
              <span className="text-muted">{course.rating.toFixed(1)} ({course.reviewCount})</span>
            </span>
            <span>{course.moduleCount} modules</span>
          </div>
          <h3 className="font-display text-xl font-bold text-ink mb-2 leading-snug">
            {course.title}
          </h3>
          <p className="text-sm text-muted line-clamp-2 mb-6">
            {course.description}
          </p>
          <div className="flex items-center justify-between pt-5 border-t border-outline-variant/30">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-primary group-hover:text-primary-dark transition-colors">
              Voir le cours
            </span>
            <span className="w-8 h-8 rounded-full bg-primary/8 flex items-center justify-center group-hover:bg-gradient-primary group-hover:text-white transition-all">
              <Icon
                name="arrow-up-right"
                className="w-4 h-4 text-primary group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
