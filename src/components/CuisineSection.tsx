"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cuisineCategories, siteConfig } from "@/data/site";
import { EDITORIAL_EASE, quietReveal, VIEWPORT_ONCE } from "@/lib/motion";

export function CuisineSection() {
  const [showMenuNote, setShowMenuNote] = useState(false);

  return (
    <section
      id="la-cucina"
      className="border-y border-sand/70 bg-cream-dark/60 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Colonna sinistra: testo + indice editoriale delle categorie */}
          <motion.div
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.015em] text-espresso sm:text-5xl">
              La nostra idea di cucina.
            </h2>

            <p className="mt-6 text-base leading-[1.8] font-light text-espresso-muted">
              Tradizione e creatività si incontrano in una proposta gastronomica
              che guarda alla cucina italiana e al territorio, con
              interpretazioni personali e abbinamenti ricercati.
            </p>

            <ul className="mt-10 divide-y divide-sand border-y border-sand">
              {cuisineCategories.map((category) => (
                <li key={category.id} className="py-5">
                  <h3 className="font-serif text-[1.45rem] font-normal text-espresso">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed font-light text-espresso-muted">
                    {category.note}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              {siteConfig.menuUrl ? (
                <a
                  href={siteConfig.menuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-espresso px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors duration-200 hover:bg-terracotta"
                >
                  Scopri il menù
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowMenuNote((prev) => !prev)}
                  aria-expanded={showMenuNote}
                  className="inline-flex cursor-pointer items-center gap-2 bg-espresso px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors duration-200 hover:bg-terracotta"
                >
                  Scopri il menù
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}

              <AnimatePresence>
                {showMenuNote && !siteConfig.menuUrl && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="mt-5 border-l-2 border-terracotta pl-4 text-sm leading-relaxed text-espresso-muted">
                      Il menù varia nel tempo ed è consultabile direttamente al
                      bistrot. Per conoscere le proposte del giorno puoi
                      chiamarci al{" "}
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="font-medium text-espresso underline decoration-sand underline-offset-4 hover:text-terracotta"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>{" "}
                      o seguire{" "}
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Colonna destra: composizione fotografica 2x2 pulita, senza badge o cornici superflue */}
          <motion.div
            variants={quietReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.1}
            className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7"
          >
            {cuisineCategories.map((category, index) => (
              <figure
                key={category.id}
                className={index % 2 === 1 ? "sm:mt-10" : ""}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand/30">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-espresso-muted">
                  {category.title}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
