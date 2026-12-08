"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { cuisineCategories, siteConfig } from "@/data/site";
import {
  EDITORIAL_EASE,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function CuisineSection() {
  const [showMenuNote, setShowMenuNote] = useState(false);

  return (
    <section
      id="la-cucina"
      className="relative border-y border-sand/60 bg-cream-dark/65 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Editorial header row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0}
              className="mb-5 flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-terracotta"
            >
              <span aria-hidden="true" className="h-px w-8 bg-terracotta/60" />
              La cucina
            </motion.p>

            <motion.h2
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.1}
              className="font-serif text-4xl leading-[1.08] font-light tracking-[-0.015em] text-espresso sm:text-5xl lg:text-[3.6rem]"
            >
              La nostra idea{" "}
              <span className="italic font-normal">di cucina.</span>
            </motion.h2>
          </div>

          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.18}
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="text-base leading-[1.8] font-light text-espresso-muted sm:text-[1.05rem]">
              Tradizione e creatività si incontrano in una proposta gastronomica
              che guarda alla cucina italiana e al territorio, con
              interpretazioni personali e abbinamenti ricercati.
            </p>
          </motion.div>
        </div>

        {/* 4 editorial photography cards with subtle staggered desktop rhythm */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-7"
        >
          {cuisineCategories.map((category, index) => (
            <motion.article
              key={category.id}
              variants={staggerItemVariants}
              className={`group flex flex-col ${
                index % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute top-4 left-4 bg-cream/90 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.2em] text-espresso backdrop-blur-xs">
                  {category.number}
                </span>
              </div>

              <div className="mt-5 flex flex-1 flex-col border-t border-sand/80 pt-4">
                <h3 className="font-serif text-2xl font-normal text-espresso transition-colors duration-300 group-hover:text-terracotta">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed font-light text-espresso-muted">
                  {category.note}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA row — official menu link if configured, otherwise honest seasonal disclosure */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.2}
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-sand/80 pt-10 sm:flex-row sm:items-center lg:mt-20"
        >
          <p className="max-w-lg text-sm leading-relaxed text-espresso-muted">
            Le categorie raccontano l&apos;impostazione della nostra tavola: la
            carta cambia nel tempo seguendo la stagionalità e le proposte della
            cucina.
          </p>

          {siteConfig.menuUrl ? (
            <a
              href={siteConfig.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2.5 bg-espresso px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-terracotta"
            >
              Scopri il menù
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setShowMenuNote((prev) => !prev)}
              aria-expanded={showMenuNote}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 bg-espresso px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-terracotta"
            >
              Scopri il menù
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
        </motion.div>

        <AnimatePresence>
          {showMenuNote && !siteConfig.menuUrl && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <div className="mt-6 flex flex-col justify-between gap-4 border border-sand bg-cream p-6 sm:flex-row sm:items-center">
                <p className="max-w-2xl text-sm leading-relaxed text-espresso-muted">
                  Il menù aggiornato è disponibile direttamente al bistrot. Per
                  conoscere le proposte del giorno o eventuali esigenze
                  alimentari, chiamaci oppure seguici su{" "}
                  <a
                    href={siteConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-espresso underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta"
                  >
                    {siteConfig.social.instagramHandle}
                  </a>
                  .
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex shrink-0 items-center gap-2 border border-espresso/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
