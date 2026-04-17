"use client";

import { useState } from "react";

const navLinks = [
  { href: "#branchen", label: "Branchen" },
  { href: "#leistungen", label: "Leistungen" },
  { href: "#preise", label: "Preise" },
  { href: "#prozess", label: "Ablauf" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Footer() {
  const [showImpressum, setShowImpressum] = useState(false);
  const [showDatenschutz, setShowDatenschutz] = useState(false);

  return (
    <>
      <footer className="bg-foreground py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-12">
            {/* Left - Logo & Description */}
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-1">
                <span className="font-serif text-2xl text-card font-medium">
                  Gabriel Digital
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              </a>
              <p className="text-card/60 max-w-md">
                Professionelle Webseiten für lokale Fachleute — klar, schnell und ohne Agentur-Aufpreis. Webdesign aus Oldenburg.
              </p>
            </div>

            {/* Right - Navigation */}
            <div className="lg:text-right">
              <nav className="flex flex-wrap gap-6 lg:justify-end">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-card/60 hover:text-card transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-card/10 flex flex-col lg:flex-row justify-between gap-4">
            <p className="text-sm text-card/40">
              © 2026 Gabriel Digital · Remus Gabriel · Oldenburg
            </p>
            <div className="flex gap-6">
              <button
                onClick={() => setShowImpressum(true)}
                className="text-sm text-card/40 hover:text-card transition-colors"
              >
                Impressum
              </button>
              <button
                onClick={() => setShowDatenschutz(true)}
                className="text-sm text-card/40 hover:text-card transition-colors"
              >
                Datenschutz
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Impressum Modal */}
      {showImpressum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-sm">
          <div className="bg-card max-w-2xl w-full max-h-[80vh] overflow-y-auto rounded-sm p-8 relative">
            <button
              onClick={() => setShowImpressum(false)}
              className="absolute top-4 right-4 p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Schließen"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-2xl mb-6">Impressum</h2>
            
            <div className="prose prose-sm text-muted-foreground">
              <h3 className="text-foreground text-lg">Angaben gemäß § 5 TMG</h3>
              <p>
                Remus Gabriel<br />
                Gabriel Digital<br />
                Graf-Spee-Straße 16a<br />
                26123 Oldenburg
              </p>

              <h3 className="text-foreground text-lg mt-6">Kontakt</h3>
              <p>
                E-Mail: kontakt@gabrieldigital.de
              </p>

              <h3 className="text-foreground text-lg mt-6">Umsatzsteuer</h3>
              <p>
                Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).
              </p>

              <h3 className="text-foreground text-lg mt-6">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h3>
              <p>
                Remus Gabriel<br />
                Graf-Spee-Straße 16a<br />
                26123 Oldenburg
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Datenschutz Modal */}
      {showDatenschutz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-sm">
          <div className="bg-card max-w-2xl w-full max-h-[80vh] overflow-y-auto rounded-sm p-8 relative">
            <button
              onClick={() => setShowDatenschutz(false)}
              className="absolute top-4 right-4 p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Schließen"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-2xl mb-6">Datenschutzerklärung</h2>
            
            <div className="prose prose-sm text-muted-foreground">
              <h3 className="text-foreground text-lg">1. Verantwortlicher</h3>
              <p>
                Remus Gabriel<br />
                Gabriel Digital<br />
                Graf-Spee-Straße 16a<br />
                26123 Oldenburg<br />
                E-Mail: kontakt@gabrieldigital.de
              </p>

              <h3 className="text-foreground text-lg mt-6">2. Datenschutz auf einen Blick</h3>
              <p>
                Diese Website setzt keine Cookies und verwendet kein Tracking. Ihre Daten werden nur im Rahmen der Kontaktaufnahme verarbeitet.
              </p>

              <h3 className="text-foreground text-lg mt-6">3. Kontaktformular</h3>
              <p>
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben zur Bearbeitung der Anfrage bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>

              <h3 className="text-foreground text-lg mt-6">4. Hosting</h3>
              <p>
                Diese Website wird bei Vercel Inc. gehostet. Die Server befinden sich in der EU bzw. den USA (Privacy Shield zertifiziert).
              </p>

              <h3 className="text-foreground text-lg mt-6">5. Ihre Rechte</h3>
              <p>
                Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer personenbezogenen Daten. Kontaktieren Sie uns hierzu unter kontakt@gabrieldigital.de.
              </p>

              <h3 className="text-foreground text-lg mt-6">6. Keine Cookies</h3>
              <p>
                Diese Website verwendet keine Cookies und keine Tracking-Dienste wie Google Analytics.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
