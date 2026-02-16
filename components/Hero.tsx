"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PROPERTY } from "@/lib/constants";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

export default function Hero() {
  const scrollToBooking = () => {
    const el = document.querySelector("#booking");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const scrollToAbout = () => {
    const el = document.querySelector("#about");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-dvh w-full overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero/hero-pool-panoramic.jpg"
        alt="Piscina privata de Le Case Magiche con vista panoramica sulle colline toscane"
        fill
        priority
        className="object-cover"
        sizes="100vw"
        quality={85}
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

      {/* Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        {/* Sottotitolo */}
        <motion.p
          variants={fadeUp}
          className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cream/80 sm:text-base"
        >
          {PROPERTY.subtitle}
        </motion.p>

        {/* Titolo */}
        <motion.h1
          variants={fadeUp}
          className="font-heading text-5xl font-bold leading-tight text-cream sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {PROPERTY.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-xl text-lg text-cream/90 sm:text-xl"
        >
          {PROPERTY.tagline}
        </motion.p>

        {/* CTA */}
        <motion.button
          variants={fadeUp}
          onClick={scrollToBooking}
          className="mt-10 rounded-full bg-terracotta px-8 py-3.5 text-lg font-semibold text-cream shadow-lg transition-all hover:bg-terracotta-dark hover:shadow-xl hover:scale-105"
        >
          Prenota il tuo soggiorno
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        aria-label="Scorri verso il basso"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={32} className="text-cream/70" />
        </motion.div>
      </motion.button>
    </section>
  );
}
