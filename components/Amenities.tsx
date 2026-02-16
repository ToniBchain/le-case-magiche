"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import LucideIcon from "@/components/ui/LucideIcon";
import { AMENITIES } from "@/lib/constants";
import { Check } from "lucide-react";

export default function Amenities() {
  return (
    <section id="amenities" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Titolo sezione */}
        <AnimatedSection className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            Comfort e servizi
          </p>
          <h2 className="font-heading text-4xl font-semibold text-brown md:text-5xl">
            Tutto ciò che serve
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brown-light">
            Due appartamenti indipendenti completamente attrezzati, piscina privata
            e tutti i comfort per una vacanza perfetta.
          </p>
        </AnimatedSection>

        {/* Gruppi amenities */}
        <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
          {AMENITIES.map((group, groupIdx) => (
            <AnimatedSection key={group.title} delay={groupIdx * 0.1}>
              <div className="rounded-2xl bg-white p-6 shadow-card md:p-8">
                {/* Header gruppo */}
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-olive/10">
                    <LucideIcon name={group.icon} size={20} className="text-olive" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-brown">
                    {group.title}
                  </h3>
                </div>

                {/* Lista items */}
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center gap-2.5 text-sm text-brown-light"
                    >
                      <Check size={16} className="shrink-0 text-terracotta" />
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
