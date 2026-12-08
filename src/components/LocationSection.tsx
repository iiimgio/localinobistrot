"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { quietReveal, VIEWPORT_ONCE } from "@/lib/motion";

export function LocationSection() {
  return (
    <section id="contatti" className="bg-cream py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          <motion.div
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.015em] text-espresso sm:text-5xl">
                Ci trovi nel cuore di Ferrara.
              </h2>

              <dl className="mt-10 divide-y divide-sand border-y border-sand">
                <div className="py-5">
                  <dt className="text-xs uppercase tracking-[0.16em] text-olive">
                    Indirizzo
                  </dt>
                  <dd className="mt-1.5 font-serif text-2xl text-espresso">
                    {siteConfig.address.street}
                  </dd>
                  <dd className="text-sm font-light text-espresso-muted">
                    {siteConfig.address.postalCode} {siteConfig.address.city} (FE)
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="text-xs uppercase tracking-[0.16em] text-olive">
                    Telefono
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-serif text-2xl text-espresso transition-colors hover:text-terracotta"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="text-xs uppercase tracking-[0.16em] text-olive">
                    Orari
                  </dt>
                  <dd className="mt-1.5">
                    {siteConfig.openingHours ? (
                      <ul className="space-y-1.5 text-sm text-espresso">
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
                      <p className="text-sm leading-relaxed font-light text-espresso-muted">
                        Per conoscere gli orari aggiornati del giorno, chiamaci o
                        controlla{" "}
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
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <a
                href={siteConfig.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-espresso px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors duration-200 hover:bg-terracotta"
              >
                Apri su Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <div className="relative z-0 isolate lg:col-span-7">
            <div className="relative h-[360px] w-full overflow-hidden border border-sand bg-cream-dark sm:h-[440px] lg:h-full lg:min-h-[500px]">
              <iframe
                title="Mappa di Localino Bistrot — Piazza Torquato Tasso 4, Ferrara"
                src={siteConfig.address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[20%] sepia-[10%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
