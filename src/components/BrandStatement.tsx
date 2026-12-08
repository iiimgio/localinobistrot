"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { quietReveal, VIEWPORT_ONCE } from "@/lib/motion";

export function BrandStatement() {
  return (
    <section
      id="filosofia"
      className="bg-cream py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6"
          >
            <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.015em] text-espresso sm:text-5xl lg:text-[3.65rem]">
              A tavola, ogni dettaglio conta.
            </h2>

            <p className="mt-8 max-w-lg text-base leading-[1.85] font-light text-espresso-muted sm:text-[1.0625rem]">
              Crediamo nel piacere delle cose fatte con cura: nei sapori,
              nell&apos;accoglienza e nel tempo trascorso insieme. Un luogo dove
              riscoprire il gusto della buona cucina in un&apos;atmosfera piacevole e
              autentica.
            </p>
          </motion.div>

          <motion.div
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.12}
            className="lg:col-span-5 lg:col-start-8"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
              <Image
                src="/images/dettaglio-tavola-lino.jpg"
                alt="Dettaglio ravvicinato di focaccia artigianale al rosmarino con olio extravergine d'oliva"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
