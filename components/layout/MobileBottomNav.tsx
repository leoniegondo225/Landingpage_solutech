"use client";

import { useState } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import { bottomNavLinks } from "@/lib/data/nav";

const icons: Record<string, IconName> = {
  Accueil: "home",
  Cours: "book",
  Avis: "star",
  FAQ: "plus",
};

export default function MobileBottomNav() {
  const [active, setActive] = useState(bottomNavLinks[0].href);

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] md:hidden bg-white/90 backdrop-blur-xl border-t border-outline-variant/40 rounded-t-2xl shadow-glass">
      <nav className="flex justify-between items-center px-2">
        {bottomNavLinks.map((link) => {
          const isActive = link.href === active;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
                isActive ? "text-primary" : "text-muted"
              }`}
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  isActive ? "bg-primary/10" : ""
                }`}
              >
                <Icon name={icons[link.label] ?? "home"} className="w-5 h-5" />
              </span>
              <span className="text-[10px] uppercase tracking-wide font-medium">
                {link.label}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
