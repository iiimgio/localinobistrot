"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryPhotos } from "@/data/site";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openLightbox = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length
    );
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? galleryPhotos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-cream py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-18 lg:flex-row lg:items-end">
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
              Gallery
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.1}
              className="font-serif text-4xl leading-[1.08] font-light tracking-[-0.015em] text-espresso sm:text-5xl"
            >
              Scorci di{" "}
              <span className="italic font-normal">tavola e stagione.</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.15}
            className="max-w-sm text-sm leading-relaxed font-light text-espresso-muted"
          >
            Seleziona una fotografia per osservarla a schermo intero.
          </motion.p>
        </div>

        {/* Editorial responsive grid — 6 unique photos */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:gap-6"
        >
          {galleryPhotos.map((photo, index) => {
            const layoutClass =
              photo.span === "large"
                ? "lg:col-span-7 aspect-[4/3]"
                : photo.span === "tall"
                  ? "lg:col-span-5 aspect-[4/3] lg:aspect-[5/4]"
                  : photo.span === "wide"
                    ? "sm:col-span-2 lg:col-span-8 aspect-[16/10]"
                    : "lg:col-span-4 aspect-[4/3]";

            return (
              <motion.div
                key={photo.id}
                variants={staggerItemVariants}
                className={`group relative overflow-hidden bg-sand/30 ${layoutClass}`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`Apri immagine: ${photo.caption}`}
                  className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-offset-[-3px]"
                >
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/65 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 opacity-0 transition-all duration-400 group-hover:opacity-100">
                    <span className="max-w-[80%] text-sm font-light text-white">
                      {photo.caption}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/50 bg-espresso/40 text-white backdrop-blur-xs">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Accessible native <dialog> lightbox */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          closeLightbox();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        aria-label="Galleria fotografica a schermo intero"
        className="editorial-lightbox"
      >
        {activePhoto && activeIndex !== null && (
          <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-8">
            {/* Top bar */}
            <div className="flex items-center justify-between text-cream">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-cream/80">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(galleryPhotos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Chiudi galleria"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-espresso"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main stage */}
            <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Immagine precedente"
                className="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-espresso/60 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-espresso sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative h-[68vh] w-full max-w-4xl px-12 sm:px-16">
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Immagine successiva"
                className="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-espresso/60 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-espresso sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <p className="text-center font-serif text-lg italic text-cream/90 sm:text-xl">
              {activePhoto.caption}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
