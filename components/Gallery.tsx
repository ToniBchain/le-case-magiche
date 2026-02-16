"use client";

import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Lightbox from "@/components/ui/Lightbox";
import {
  GALLERY_IMAGES,
  GALLERY_FILTERS,
  type ImageCategory,
  type GalleryImage,
} from "@/lib/constants";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<ImageCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo<GalleryImage[]>(() => {
    if (activeFilter === "all") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeFilter);
  }, [activeFilter]);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <section id="gallery" className="bg-cream-dark py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Titolo */}
        <AnimatedSection className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            Galleria fotografica
          </p>
          <h2 className="font-heading text-4xl font-semibold text-brown md:text-5xl">
            Scopri gli spazi
          </h2>
        </AnimatedSection>

        {/* Filtri */}
        <AnimatedSection className="mb-10" delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2">
            {GALLERY_FILTERS.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  activeFilter === filter.value
                    ? "bg-olive text-cream shadow-md"
                    : "bg-white text-brown-light hover:bg-olive/10"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Griglia masonry */}
        <motion.div
          layout
          className="columns-1 gap-4 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((img, idx) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] as const }}
                className="mb-4 break-inside-avoid"
              >
                <button
                  onClick={() => openLightbox(idx)}
                  className="group relative block w-full overflow-hidden rounded-xl focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    className="w-full rounded-xl transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 rounded-xl bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          initialIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
}
