"use client";

import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LucideIcon from "@/components/ui/LucideIcon";
import { ABOUT_TEXT, STATS, HIGHLIGHTS } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Titolo sezione */}
        <AnimatedSection className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            Benvenuti
          </p>
          <h2 className="font-heading text-4xl font-semibold text-brown md:text-5xl">
            La nostra storia
          </h2>
        </AnimatedSection>

        {/* Grid: testo + immagine */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Testo */}
          <AnimatedSection direction="left">
            <div className="space-y-5 text-brown-light leading-relaxed">
              <p>{ABOUT_TEXT.paragraph1}</p>
              <p>{ABOUT_TEXT.paragraph2}</p>
              <p>{ABOUT_TEXT.paragraph3}</p>
            </div>
          </AnimatedSection>

          {/* Immagine featured */}
          <AnimatedSection direction="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
              <Image
                src="/images/exterior/ext-casale-full-facade.jpg"
                alt="Casale in pietra Le Case Magiche visto dal giardino"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </AnimatedSection>
        </div>

        {/* Statistiche */}
        <AnimatedSection className="mt-16" delay={0.1}>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white p-6 text-center shadow-card"
              >
                <span className="font-heading text-4xl font-bold text-terracotta">
                  {stat.value}
                </span>
                <span className="mt-1 block text-sm text-brown-light">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Feature highlights */}
        <AnimatedSection className="mt-16" delay={0.2}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2 rounded-xl bg-white p-5 text-center shadow-card transition-shadow hover:shadow-card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/10">
                  <LucideIcon name={item.icon} size={22} className="text-olive" />
                </div>
                <span className="text-sm font-semibold text-brown">
                  {item.label}
                </span>
                <span className="text-xs text-brown-light">
                  {item.description}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
