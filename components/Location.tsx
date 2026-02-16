"use client";

import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LucideIcon from "@/components/ui/LucideIcon";
import { PROPERTY, POINTS_OF_INTEREST } from "@/lib/constants";
import { ExternalLink } from "lucide-react";

const typeIcons: Record<string, string> = {
  spiaggia: "Waves",
  terme: "Thermometer",
  borgo: "Home",
  natura: "TreePine",
  famiglia: "Baby",
  vino: "CupSoda",
  trasporto: "ArrowRight",
};

export default function Location() {
  return (
    <section id="location" className="bg-cream-dark py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Titolo */}
        <AnimatedSection className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            Posizione strategica
          </p>
          <h2 className="font-heading text-4xl font-semibold text-brown md:text-5xl">
            Tra mare e colline
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brown-light">
            Nel cuore della Costa degli Etruschi, a pochi minuti dalle spiagge più
            belle, dalle terme naturali e dai borghi storici della Toscana.
          </p>
        </AnimatedSection>

        {/* Mappa + Link */}
        <AnimatedSection className="mb-16" delay={0.1}>
          <div className="relative overflow-hidden rounded-2xl shadow-card">
            <Image
              src={`https://maps.googleapis.com/maps/api/staticmap?center=${PROPERTY.coordinates.lat},${PROPERTY.coordinates.lng}&zoom=12&size=1200x400&scale=2&maptype=terrain&markers=color:red%7C${PROPERTY.coordinates.lat},${PROPERTY.coordinates.lng}&key=`}
              alt="Mappa della posizione de Le Case Magiche a Campiglia Marittima"
              width={1200}
              height={400}
              className="w-full object-cover"
              unoptimized
            />
            {/* Overlay con fallback se API key non disponibile */}
            <div className="absolute inset-0 flex items-center justify-center bg-olive/80">
              <div className="text-center">
                <LucideIcon name="MapPin" size={48} className="mx-auto mb-3 text-terracotta" />
                <p className="font-heading text-2xl font-semibold text-cream">
                  Campiglia Marittima
                </p>
                <p className="mt-1 text-cream/70">
                  Costa degli Etruschi, Toscana
                </p>
                <a
                  href={PROPERTY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-terracotta-dark"
                >
                  Apri in Google Maps
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* POI Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS_OF_INTEREST.map((poi, idx) => (
            <AnimatedSection key={poi.name} delay={idx * 0.05}>
              <div className="flex h-full flex-col rounded-xl bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sea/10">
                    <LucideIcon
                      name={typeIcons[poi.type] || "MapPin"}
                      size={18}
                      className="text-sea"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-brown">
                      {poi.name}
                    </h3>
                    <p className="text-xs font-medium text-terracotta">
                      {poi.distance}
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-brown-light">
                  {poi.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
