"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { quietReveal, VIEWPORT_ONCE } from "@/lib/motion";

export function ReservationSection() {
  const bookingHref =
    siteConfig.contact.bookingUrl ?? siteConfig.contact.phoneHref;
  const isExternalBooking = Boolean(siteConfig.contact.bookingUrl);

  return (
    <section
      id="prenota"
      className="bg-espresso py-24 text-cream sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={quietReveal}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl leading-[1.06] font-normal tracking-[-0.015em] text-white sm:text-5xl lg:text-6xl">
              Il tuo tavolo ti aspetta.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-[1.8] font-light text-cream/80 sm:text-lg">
              Che sia una cena speciale o semplicemente il piacere di condividere
              qualcosa di buono, ti aspettiamo al Localino.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
            <a
              href={bookingHref}
              {...(isExternalBooking
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex w-full items-center justify-center bg-terracotta px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-cream hover:text-espresso sm:w-auto"
            >
              Contattaci per prenotare
            </a>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-sand/85">
              <a
                href={siteConfig.contact.phoneHref}
                className="transition-colors hover:text-white"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                {siteConfig.social.instagramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
