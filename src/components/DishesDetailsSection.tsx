"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { editorialDetails } from "@/data/site";
import { fadeUpVariants, imageRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";

export function DishesDetailsSection() {
  const [first, second, third] = editorialDetails;

  return (
    <section className="relative bg-cream py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-20 lg:flex-row lg:items-end">
          <div>
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0}
              className="mb-4 flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-olive"
            >
              <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
              Piatti e dettagli
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.1}
              className="font-serif text-4xl leading-[1.08] font-light tracking-[-0.015em] text-espresso sm:text-5xl"
            >
              Materia, luce e{" "}
              <span className="italic font-normal text-olive-dark">
                artigianalità.
              </span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.15}
            className="max-w-md text-sm leading-relaxed font-light text-espresso-muted sm:text-base"
          >
            Un racconto visivo fatto di texture, preparazioni espresse e
            semplicità ricercata.
          </motion.p>
        </div>

        {/* Asymmetric editorial magazine spread */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left large horizontal feature */}
          <motion.figure
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.05}
            className="group lg:col-span-7"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
              <Image
                src={first.image}
                alt={first.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </div>
            <figcaption className="mt-4 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-terracotta">
                {first.tag}
              </span>
              <span className="max-w-md text-sm font-light text-espresso-muted sm:text-right">
                {first.caption}
              </span>
            </figcaption>
          </motion.figure>

          {/* Right tall vertical editorial shot */}
          <motion.figure
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.18}
            className="group lg:col-span-5 lg:mt-16"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
              <Image
                src={second.image}
                alt={second.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </div>
            <figcaption className="mt-4 space-y-1.5">
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-olive">
                {second.tag}
              </span>
              <span className="block text-sm font-light text-espresso-muted">
                {second.caption}
              </span>
            </figcaption>
          </motion.figure>

          {/* Offset lower editorial detail + quote */}
          <div className="grid grid-cols-1 items-center gap-10 lg:col-span-12 lg:mt-4 lg:grid-cols-12 lg:gap-12">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.1}
              className="order-2 lg:order-1 lg:col-span-5 lg:col-start-2"
            >
              <blockquote className="border-l-2 border-terracotta/70 pl-6">
                <p className="font-serif text-2xl leading-snug italic text-espresso sm:text-3xl">
                  &ldquo;La buona cucina non ha bisogno di eccessi: vive di
                  equilibrio, calore e tempo condiviso.&rdquo;
                </p>
                <footer className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-espresso-muted">
                  Localino Bistrot · Ferrara
                </footer>
              </blockquote>
            </motion.div>

            <motion.figure
              variants={imageRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.2}
              className="group order-1 lg:order-2 lg:col-span-5 lg:col-start-8"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-sand/30">
                <Image
                  src={third.image}
                  alt={third.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              </div>
              <figcaption className="mt-4 space-y-1.5">
                <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-terracotta">
                  {third.tag}
                </span>
                <span className="block text-sm font-light text-espresso-muted">
                  {third.caption}
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
