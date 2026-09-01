"use client";

import { motion } from "framer-motion";
import Icon, { type IconName } from "@/components/ui/Icon";

interface StatBadgeProps {
  icon: IconName;
  label: string;
  value: string;
  className?: string;
}

export default function StatBadge({
  icon,
  label,
  value,
  className = "",
}: StatBadgeProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`glass-dark rounded-2xl p-4 z-20 ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white shrink-0 shadow-glow">
          <Icon name={icon} className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-blue-100/80">{label}</p>
          <p className="font-display text-lg font-bold text-white leading-tight">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}
