"use client";

import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { PROPERTY, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="bg-brown text-cream">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {/* Colonna 1: Brand + contatti */}
            <div>
              <h3 className="font-heading text-2xl font-semibold">
                {PROPERTY.name}
              </h3>
              <p className="mt-2 text-sm text-cream/60">
                {PROPERTY.type}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center gap-2.5">
                  <MapPin size={16} className="shrink-0 text-terracotta" />
                  <span className="text-cream/80">{PROPERTY.address}</span>
                </li>
                <li>
                  <a
                    href={`tel:${PROPERTY.phone}`}
                    className="flex items-center gap-2.5 text-cream/80 transition-colors hover:text-cream"
                  >
                    <Phone size={16} className="shrink-0 text-terracotta" />
                    {PROPERTY.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROPERTY.email}`}
                    className="flex items-center gap-2.5 text-cream/80 transition-colors hover:text-cream"
                  >
                    <Mail size={16} className="shrink-0 text-terracotta" />
                    {PROPERTY.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Colonna 2: Link rapidi */}
            <div>
              <h4 className="font-heading text-lg font-semibold">Link rapidi</h4>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-sm text-cream/70 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Colonna 3: Info + badge */}
            <div>
              <h4 className="font-heading text-lg font-semibold">Informazioni</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
                <li>Check-in: {PROPERTY.checkIn}</li>
                <li>Check-out: {PROPERTY.checkOut}</li>
                <li>CIR: {PROPERTY.registration}</li>
              </ul>

              {/* Badge prenotazione diretta */}
              <div className="mt-6 rounded-lg border border-terracotta/30 bg-terracotta/10 px-4 py-3">
                <p className="text-center text-sm font-semibold text-terracotta-light">
                  Prenotazione diretta
                </p>
                <p className="text-center text-xs text-cream/60">
                  Miglior prezzo garantito
                </p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 border-t border-cream/10 pt-6 text-center text-xs text-cream/40">
            <p>
              © {new Date().getFullYear()} {PROPERTY.name}. Tutti i diritti
              riservati.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a
        href={`https://wa.me/${PROPERTY.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contattaci su WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle size={26} fill="currentColor" />
      </a>
    </>
  );
}
