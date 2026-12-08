"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Instagram, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { fadeUpVariants, VIEWPORT_ONCE } from "@/lib/motion";

export function ReservationSection() {
  const bookingHref =
    siteConfig.contact.bookingUrl ?? siteConfig.contact.phoneHref;
  const isExternalBooking = Boolean(siteConfig.contact.bookingUrl);

  return (
    <section
      id="prenota"
      className="relative overflow-hidden bg-espresso py-24 text-cream sm:py-32 lg:py-36"
    >
      {/* Subtle architectural hairline decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sand/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-terracotta/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1000px] px-5 text-center sm:px-8 lg:px-12">
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0}
          className="mb-6 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-sand"
        >
          <span aria-hidden="true" className="h-px w-8 bg-sand/50" />
          Prenotazioni
          <span aria-hidden="true" className="h-px w-8 bg-sand/50" />
        </motion.p>

        <motion.h2
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.1}
          className="font-serif text-4xl leading-[1.06] font-light tracking-[-0.015em] text-white sm:text-5xl lg:text-6xl"
        >
          Il tuo tavolo{" "}
          <span className="italic font-normal text-sand">ti aspetta.</span>
        </motion.h2>

        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.2}
          className="mx-auto mt-7 max-w-xl text-base leading-[1.85] font-light text-cream/80 sm:text-lg"
        >
          Che sia una cena speciale o semplicemente il piacere di condividere
          qualcosa di buono, ti aspettiamo al Localino.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.3}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={bookingHref}
            {...(isExternalBooking
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="group inline-flex w-full items-center justify-center gap-3 bg-terracotta px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-cream hover:text-espresso sm:w-auto"
          >
            <Phone className="h-4 w-4" />
            Contattaci per prenotare
          </a>

          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2.5 border border-sand/35 px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:border-cream hover:bg-white/10 sm:w-auto"
          >
            <Instagram className="h-4 w-4" />
            {siteConfig.social.instagramHandle}
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.38}
          className="mt-8 text-xs tracking-[0.18em] text-sand/75 uppercase"
        >
          Telefono: {siteConfig.contact.phoneDisplay} ·{" "}
          {siteConfig.address.street}, {siteConfig.address.city}
        </motion.p>
      </div>
    </section>
  );
}
