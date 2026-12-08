"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { fadeUpVariants, imageRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";

export function BrandStatement() {
  return (
    <section
      id="filosofia"
      className="relative bg-cream py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy — generous breathing room */}
          <div className="lg:col-span-6 lg:pr-8">
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0}
              className="mb-6 flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-olive"
            >
              <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
              La nostra filosofia
            </motion.p>

            <motion.h2
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.1}
              className="font-serif text-4xl leading-[1.08] font-light tracking-[-0.015em] text-espresso sm:text-5xl lg:text-[3.75rem]"
            >
              A tavola,{" "}
              <span className="italic font-normal text-terracotta">
                ogni dettaglio
              </span>{" "}
              conta.
            </motion.h2>

            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.2}
              className="mt-8 max-w-xl text-base leading-[1.85] font-light text-espresso-muted sm:text-lg"
            >
              Crediamo nel piacere delle cose fatte con cura: nei sapori,
              nell&apos;accoglienza e nel tempo trascorso insieme. Un luogo dove
              riscoprire il gusto della buona cucina in un&apos;atmosfera piacevole e
              autentica.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.3}
              className="mt-10 flex items-center gap-6 border-t border-sand/80 pt-7"
            >
              <div>
                <p className="font-serif text-xl italic text-espresso">
                  Tradizione &amp; misura
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-espresso-muted">
                  Cucina italiana, mediterranea e del territorio
                </p>
              </div>
            </motion.div>
          </div>

          {/* Asymmetric vertical editorial frame */}
          <div className="lg:col-span-5 lg:col-start-8">
            <motion.figure
              variants={imageRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.15}
              className="group relative"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
                <Image
                  src="/images/dettaglio-tavola-lino.jpg"
                  alt="Dettaglio ravvicinato di focaccia artigianale al rosmarino con olio extravergine d'oliva"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[0.72rem] tracking-[0.12em] text-espresso-muted">
                <span className="uppercase">Editorial Bistro</span>
                <span className="italic font-serif text-sm text-espresso/80">
                  La cura nei piccoli gesti
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
