"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { editorialDetails } from "@/data/site";
import { quietReveal, VIEWPORT_ONCE } from "@/lib/motion";

export function DishesDetailsSection() {
  const [first, second, third] = editorialDetails;

  return (
    <section
      aria-label="Piatti e dettagli"
      className="bg-cream py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Composizione fotografica asimmetrica: le immagini parlano senza testo superfluo */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.figure
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
              <Image
                src={first.image}
                alt={first.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
              />
            </div>
            <figcaption className="mt-3 text-sm font-light text-espresso-muted">
              {first.caption}
            </figcaption>
          </motion.figure>

          <motion.figure
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.1}
            className="lg:col-span-5 lg:mt-24"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
              <Image
                src={second.image}
                alt={second.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
              />
            </div>
            <figcaption className="mt-3 text-sm font-light text-espresso-muted">
              {second.caption}
            </figcaption>
          </motion.figure>

          <motion.figure
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.12}
            className="lg:col-span-6 lg:col-start-2 lg:-mt-16"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-sand/30">
              <Image
                src={third.image}
                alt={third.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
              />
            </div>
            <figcaption className="mt-3 text-sm font-light text-espresso-muted">
              {third.caption}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
