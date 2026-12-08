"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const menuHref = siteConfig.menuUrl ?? "#la-cucina";
  const isExternalMenu = Boolean(siteConfig.menuUrl);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-espresso"
    >
      {/* Full-bleed editorial background photograph */}
      <motion.div
        style={{ y: imageY }}
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-tavola-bistrot.jpg"
          alt="Tavola apparecchiata da bistrot italiano con pasta fresca, vino e ceramiche in luce calda naturale"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Calibrated warm dark overlay for high editorial contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1815]/88 via-[#1D1815]/40 to-[#1D1815]/48"
      />

      {/* Editorial framing metadata */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col justify-end px-5 pt-32 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
            className="mb-6 flex flex-wrap items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-cream/85"
          >
            <span>Localino Bistrot</span>
            <span aria-hidden="true" className="h-px w-8 bg-sand/60" />
            <span>Ferrara, Italia</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: EDITORIAL_EASE }}
            className="font-serif text-[2.9rem] leading-[1.03] font-light tracking-[-0.015em] text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          >
            Il piacere di{" "}
            <span className="italic font-normal text-cream">stare a tavola.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed font-light text-cream/88 sm:text-lg md:text-[1.15rem]"
          >
            Una cucina che incontra la tradizione, la curiosità e il piacere di
            condividere.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href={menuHref}
              {...(isExternalMenu
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center justify-center bg-cream px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-espresso transition-all duration-300 hover:bg-terracotta hover:text-white"
            >
              Scopri il menù
            </a>
            <a
              href="#prenota"
              className="inline-flex items-center justify-center border border-white/65 bg-white/8 px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-xs transition-all duration-300 hover:border-white hover:bg-white hover:text-espresso"
            >
              Prenota un tavolo
            </a>
          </motion.div>
        </div>

        {/* Bottom editorial strip + scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.8, ease: EDITORIAL_EASE }}
          className="mt-12 flex items-end justify-between border-t border-white/20 pt-5 sm:mt-16"
        >
          <p className="text-xs tracking-[0.14em] text-cream/75 uppercase">
            Piazza Torquato Tasso 4 · Centro Storico
          </p>

          <a
            href="#filosofia"
            aria-label="Scorri alla sezione successiva"
            className="group inline-flex items-center gap-2.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-cream/80 transition-colors hover:text-white"
          >
            <span className="hidden sm:inline">Scorri</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:border-white">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
