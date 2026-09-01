"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { mainNavLinks } from "@/lib/data/nav";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="top"
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/80 backdrop-blur-xl shadow-glass border-b border-outline-variant/40"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <div className="flex items-center gap-10">
          <Link
            className="font-display text-2xl font-extrabold tracking-tight text-ink flex items-center gap-2"
            href="#top"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow text-white text-base">
              S
            </span>
            <span>
              Solutech<span className="gradient-text">.</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {mainNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-muted hover:text-primary hover:bg-primary/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button href="#footer" variant="ghost" className="hidden md:inline-flex">
            Nous contacter
          </Button>
          <Button href="#courses" variant="primary" className="hidden sm:inline-flex">
            Découvrir les cours
          </Button>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden text-ink p-2 rounded-full border border-outline-variant active:bg-primary active:text-white active:border-primary transition-colors"
          >
            <Icon name={menuOpen ? "close" : "menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-margin-mobile pb-4 pt-4 max-w-container-max mx-auto border-t border-outline-variant/40 mt-2">
              {mainNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-muted hover:text-primary transition-colors py-3 border-b border-outline-variant/20"
                >
                  {link.label}
                </a>
              ))}
              <Button
                href="#courses"
                variant="primary"
                className="sm:hidden mt-4"
                onClick={() => setMenuOpen(false)}
              >
                Découvrir les cours
              </Button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
