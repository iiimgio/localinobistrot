"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { atmospherePhotos } from "@/data/site";
import { quietReveal, VIEWPORT_ONCE } from "@/lib/motion";

export function AtmosphereSection() {
  return (
    <section
      id="il-locale"
      className="border-t border-sand/70 bg-cream-dark/55 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <motion.div
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.015em] text-espresso sm:text-5xl">
              Un piccolo luogo, tanti momenti da ricordare.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-[1.85] font-light text-espresso-muted">
              <p>
                In Piazza Torquato Tasso, nel centro storico di Ferrara,
                Localino è uno spazio raccolto dove fermarsi con calma, senza
                formalità inutili.
              </p>
              <p>
                Qualche tavolo curato, un rapporto diretto e cordiale, e il
                piacere semplice di mangiare bene in compagnia.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.1}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-12 gap-4 sm:gap-6">
              <div className="col-span-12 sm:col-span-7">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
                  <Image
                    src={atmospherePhotos.primary.image}
                    alt={atmospherePhotos.primary.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 34vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="col-span-12 flex flex-col gap-4 sm:col-span-5 sm:gap-6 sm:pt-10">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
                  <Image
                    src={atmospherePhotos.secondary.image}
                    alt={atmospherePhotos.secondary.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="object-cover"
                  />
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
                  <Image
                    src={atmospherePhotos.tertiary.image}
                    alt={atmospherePhotos.tertiary.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
