"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { Wordmark } from "./Wordmark";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isLightHeader = !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-sand/70 bg-cream/95 py-3.5 backdrop-blur-sm"
            : "bg-transparent py-5 sm:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            aria-label="Localino Bistrot — Torna in cima"
            className="relative z-50 transition-opacity hover:opacity-80"
            onClick={() => setMobileOpen(false)}
          >
            <Wordmark tone={isLightHeader ? "light" : "dark"} size="md" />
          </a>

          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-9 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[0.875rem] font-normal tracking-[0.02em] transition-colors duration-200 ${
                  isLightHeader
                    ? "text-white/90 hover:text-white"
                    : "text-espresso/80 hover:text-espresso"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#prenota"
              className={`inline-flex items-center justify-center border px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                isLightHeader
                  ? "border-white/75 text-white hover:bg-white hover:text-espresso"
                  : "border-espresso bg-espresso text-cream hover:border-terracotta hover:bg-terracotta"
              }`}
            >
              Prenota un tavolo
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
            className={`relative z-50 inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
              isLightHeader
                ? "border-white/40 text-white"
                : "border-sand text-espresso"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu di navigazione"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-cream px-6 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-sand/70 py-4 font-serif text-3xl font-normal text-espresso transition-colors hover:text-terracotta"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="space-y-5">
              <a
                href="#prenota"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center bg-espresso px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-terracotta"
              >
                Prenota un tavolo
              </a>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-espresso-muted">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-espresso"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-espresso"
                >
                  {siteConfig.social.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
