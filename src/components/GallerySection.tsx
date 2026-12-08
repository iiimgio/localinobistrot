"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryPhotos } from "@/data/site";
import { quietReveal, VIEWPORT_ONCE } from "@/lib/motion";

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
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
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
    <section id="gallery" className="bg-cream py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end">
          <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.015em] text-espresso sm:text-5xl">
            Gallery
          </h2>
          <p className="text-sm font-light text-espresso-muted">
            Clicca su una foto per ingrandirla.
          </p>
        </div>

        <motion.div
          variants={quietReveal}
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
              <div
                key={photo.id}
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
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              </div>
            );
          })}
        </motion.div>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          closeLightbox();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        aria-label="Galleria fotografica a schermo intero"
        className="editorial-lightbox"
      >
        {activePhoto && activeIndex !== null && (
          <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-8">
            <div className="flex items-center justify-between text-cream">
              <span className="text-xs tracking-[0.2em] text-cream/75">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(galleryPhotos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Chiudi galleria"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-espresso"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Immagine precedente"
                className="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-espresso/60 text-white transition-colors hover:bg-white hover:text-espresso sm:left-2"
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
                className="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-espresso/60 text-white transition-colors hover:bg-white hover:text-espresso sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="text-center font-serif text-lg text-cream/90">
              {activePhoto.caption}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
