"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Clock, Instagram, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { fadeUpVariants, VIEWPORT_ONCE } from "@/lib/motion";

export function LocationSection() {
  return (
    <section
      id="contatti"
      className="relative bg-cream py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Contact & Address column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <motion.p
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0}
                className="mb-5 flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-olive"
              >
                <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
                Dove siamo
              </motion.p>

              <motion.h2
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.1}
                className="font-serif text-4xl leading-[1.08] font-light tracking-[-0.015em] text-espresso sm:text-5xl"
              >
                Ci trovi nel cuore{" "}
                <span className="italic font-normal text-terracotta">
                  di Ferrara.
                </span>
              </motion.h2>

              <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.18}
                className="mt-10 divide-y divide-sand/80 border-y border-sand/80"
              >
                {/* Address */}
                <div className="flex items-start gap-4 py-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-espresso-muted">
                      Indirizzo
                    </p>
                    <p className="mt-1 font-serif text-xl text-espresso">
                      {siteConfig.address.street}
                    </p>
                    <p className="text-sm font-light text-espresso-muted">
                      {siteConfig.address.postalCode} {siteConfig.address.city}{" "}
                      (FE)
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 py-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-espresso-muted">
                      Telefono
                    </p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="mt-1 inline-block font-serif text-xl text-espresso transition-colors hover:text-terracotta"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Hours — only official verified hours are rendered */}
                <div className="flex items-start gap-4 py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
                  <div className="w-full">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-espresso-muted">
                      Orari di apertura
                    </p>
                    {siteConfig.openingHours ? (
                      <ul className="mt-2 space-y-1.5 text-sm text-espresso">
                        {siteConfig.openingHours.map((item) => (
                          <li
                            key={item.days}
                            className="flex items-center justify-between gap-4"
                          >
                            <span className="font-light text-espresso-muted">
                              {item.days}
                            </span>
                            <span className="font-medium">{item.hours}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1.5 text-sm leading-relaxed font-light text-espresso-muted">
                        Per verificare gli orari aggiornati del giorno, ti
                        invitiamo a contattarci telefonicamente o a consultare il
                        nostro profilo Instagram{" "}
                        <a
                          href={siteConfig.social.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
                        >
                          {siteConfig.social.instagramHandle}
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.26}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={siteConfig.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-espresso px-6 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-terracotta"
              >
                Apri su Google Maps
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-sand px-5 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:border-espresso"
              >
                <Instagram className="h-4 w-4 text-terracotta" />
                Instagram
              </a>
            </motion.div>
          </div>

          {/* Responsive lazy-loaded map */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.15}
            className="lg:col-span-7"
          >
            <div className="relative h-[380px] w-full overflow-hidden border border-sand/80 bg-cream-dark sm:h-[460px] lg:h-full lg:min-h-[520px]">
              <iframe
                title="Mappa di Localino Bistrot — Piazza Torquato Tasso 4, Ferrara"
                src={siteConfig.address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[25%] sepia-[12%] contrast-[0.98]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
