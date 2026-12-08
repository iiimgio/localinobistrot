"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "@/data/site";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const menuHref = siteConfig.menuUrl ?? "#la-cucina";
  const isExternalMenu = Boolean(siteConfig.menuUrl);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-espresso"
    >
      <motion.div
        style={{ y: imageY }}
        initial={{ scale: 1.04, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-tavola-bistrot.jpg"
          alt="Tavola apparecchiata da bistrot italiano con pasta, vino e piatti in ceramica"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Scrim leggero per leggibilità del testo senza snaturare la fotografia */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1714]/82 via-[#1C1714]/32 to-[#1C1714]/38"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col justify-end px-5 pt-32 pb-10 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: EDITORIAL_EASE }}
          className="max-w-2xl"
        >
          <p className="mb-5 text-xs font-medium tracking-[0.2em] text-cream/80 uppercase">
            Localino Bistrot · Ferrara, Italia
          </p>

          <h1 className="font-serif text-[2.85rem] leading-[1.04] font-normal tracking-[-0.015em] text-white sm:text-6xl lg:text-[4.85rem]">
            Il piacere di stare a tavola.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed font-light text-cream/88 sm:text-lg">
            Una cucina che incontra la tradizione, la curiosità e il piacere di
            condividere.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={menuHref}
              {...(isExternalMenu
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center justify-center bg-cream px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-espresso transition-colors duration-200 hover:bg-terracotta hover:text-white"
            >
              Scopri il menù
            </a>
            <a
              href="#prenota"
              className="inline-flex items-center justify-center border border-white/70 px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-white hover:text-espresso"
            >
              Prenota un tavolo
            </a>
          </div>
        </motion.div>

        <div className="mt-12 flex items-center justify-between text-xs text-cream/75 sm:mt-16">
          <span>Piazza Torquato Tasso 4</span>
          <a
            href="#filosofia"
            className="tracking-[0.16em] uppercase transition-colors hover:text-white"
          >
            Scorri ↓
          </a>
        </div>
      </div>
    </section>
  );
}
