"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard, Zoom } from "swiper/modules";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/lib/constants";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/zoom";

interface LightboxProps {
  images: GalleryImage[];
  initialIndex: number;
  onClose: () => void;
}

export default function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  // Blocca scroll del body
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Chiudi con Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90"
        onClick={onClose}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-[70] rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          aria-label="Chiudi lightbox"
        >
          <X size={24} />
        </button>

        {/* Swiper carousel */}
        <div
          className="h-full w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <Swiper
            modules={[Navigation, Keyboard, Zoom]}
            initialSlide={initialIndex}
            navigation={{
              prevEl: ".lightbox-prev",
              nextEl: ".lightbox-next",
            }}
            keyboard={{ enabled: true }}
            zoom={{ maxRatio: 3 }}
            spaceBetween={20}
            className="h-full w-full"
          >
            {images.map((img) => (
              <SwiperSlide
                key={img.src}
                className="flex items-center justify-center"
              >
                <div className="swiper-zoom-container flex h-full items-center justify-center p-8">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    className="max-h-[85vh] w-auto rounded-lg object-contain"
                    sizes="100vw"
                    quality={90}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom navigation */}
          <button
            className="lightbox-prev absolute left-4 top-1/2 z-[70] -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Immagine precedente"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="lightbox-next absolute right-4 top-1/2 z-[70] -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Immagine successiva"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
