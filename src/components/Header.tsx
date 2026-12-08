"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, Instagram } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { Wordmark } from "./Wordmark";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream/92 backdrop-blur-md border-b border-sand/60 py-3.5 shadow-[0_4px_24px_rgba(41,35,31,0.05)]"
            : "bg-transparent py-5 sm:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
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
            className="hidden items-center gap-8 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative text-[0.8125rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                  isLightHeader
                    ? "text-white/90 hover:text-white"
                    : "text-espresso/80 hover:text-espresso"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                    isLightHeader ? "bg-white" : "bg-terracotta"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="#prenota"
              className={`inline-flex items-center justify-center border px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                isLightHeader
                  ? "border-white/75 bg-white/10 text-white backdrop-blur-xs hover:border-white hover:bg-white hover:text-espresso"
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
                ? "border-white/40 text-white hover:bg-white/15"
                : "border-sand text-espresso hover:bg-cream-dark"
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
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-cream px-6 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col gap-5">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.06 * index,
                    ease: EDITORIAL_EASE,
                  }}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-sand/60 pb-4 font-serif text-3xl font-normal text-espresso transition-colors hover:text-terracotta"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: EDITORIAL_EASE }}
              className="space-y-5"
            >
              <a
                href="#prenota"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center bg-espresso px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-terracotta"
              >
                Prenota un tavolo
              </a>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-espresso-muted">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-espresso"
                >
                  <Phone className="h-3.5 w-3.5 text-terracotta" />
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-espresso"
                >
                  <Instagram className="h-3.5 w-3.5 text-terracotta" />
                  {siteConfig.social.instagramHandle}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
