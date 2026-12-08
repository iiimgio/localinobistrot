"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { atmospherePhotos } from "@/data/site";
import { fadeUpVariants, imageRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";

export function AtmosphereSection() {
  return (
    <section
      id="il-locale"
      className="relative border-t border-sand/60 bg-cream-dark/55 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Editorial narrative column */}
          <div className="lg:sticky lg:top-32 lg:col-span-5">
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0}
              className="mb-5 flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-terracotta"
            >
              <span aria-hidden="true" className="h-px w-8 bg-terracotta/60" />
              Il locale
            </motion.p>

            <motion.h2
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.1}
              className="font-serif text-4xl leading-[1.08] font-light tracking-[-0.015em] text-espresso sm:text-5xl lg:text-[3.45rem]"
            >
              Un piccolo luogo,{" "}
              <span className="italic font-normal">
                tanti momenti da ricordare.
              </span>
            </motion.h2>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.2}
              className="mt-8 space-y-5 text-base leading-[1.85] font-light text-espresso-muted"
            >
              <p>
                Affacciato su Piazza Torquato Tasso, nel centro storico di
                Ferrara, Localino Bistrot nasce come uno spazio raccolto dove
                rallentare e godersi la tavola senza formalità superflue.
              </p>
              <p>
                Un&apos;accoglienza diretta e cordiale, un ambiente curato nei
                dettagli e il piacere di ritrovarsi per un pranzo rilassato, un
                calice o una cena in buona compagnia.
              </p>
            </motion.div>

            <motion.dl
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.28}
              className="mt-10 grid grid-cols-2 gap-6 border-t border-sand/80 pt-7"
            >
              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-olive">
                  Atmosfera
                </dt>
                <dd className="mt-1.5 font-serif text-xl text-espresso">
                  Intima &amp; conviviale
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-olive">
                  Posizione
                </dt>
                <dd className="mt-1.5 font-serif text-xl text-espresso">
                  Piazza Torquato Tasso
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Editorial 3-photo collage */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-12 gap-4 sm:gap-6">
              {/* Tall primary visual */}
              <motion.figure
                variants={imageRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.08}
                className="group col-span-12 sm:col-span-7"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
                  <Image
                    src={atmospherePhotos.primary.image}
                    alt={atmospherePhotos.primary.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 32vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
                <figcaption className="mt-3 text-xs font-light text-espresso-muted">
                  {atmospherePhotos.primary.caption}
                </figcaption>
              </motion.figure>

              {/* Stacked right visuals */}
              <div className="col-span-12 flex flex-col gap-4 sm:col-span-5 sm:gap-6 sm:pt-12">
                <motion.figure
                  variants={imageRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  custom={0.18}
                  className="group"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
                    <Image
                      src={atmospherePhotos.secondary.image}
                      alt={atmospherePhotos.secondary.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 24vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs font-light text-espresso-muted">
                    {atmospherePhotos.secondary.caption}
                  </figcaption>
                </motion.figure>

                <motion.figure
                  variants={imageRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  custom={0.26}
                  className="group"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
                    <Image
                      src={atmospherePhotos.tertiary.image}
                      alt={atmospherePhotos.tertiary.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 24vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs font-light text-espresso-muted">
                    {atmospherePhotos.tertiary.caption}
                  </figcaption>
                </motion.figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
