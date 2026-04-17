"use client";

import { useScrollAnimationMultiple } from "@/hooks/use-scroll-animation";

const services = [
  {
    number: "01",
    title: "Webdesign & Entwicklung",
    description: "Individuelle, responsive Websites — vom Konzept bis zum Launch.",
  },
  {
    number: "02",
    title: "Google My Business",
    description: "Optimierung deines Google-Profils für lokale Sichtbarkeit.",
  },
  {
    number: "03",
    title: "DSGVO & Impressum-Paket",
    description: "Rechtssichere Texte und Cookie-Banner für deine Website.",
  },
  {
    number: "04",
    title: "Copywriting",
    description: "Überzeugende Texte, die deine Expertise kommunizieren.",
  },
  {
    number: "05",
    title: "SEO-Grundlagen",
    description: "On-Page-Optimierung für bessere Auffindbarkeit bei Google.",
  },
  {
    number: "06",
    title: "Pflege & Updates",
    description: "Laufende Betreuung und technische Aktualisierungen.",
  },
];

export function Services() {
  const containerRef = useScrollAnimationMultiple();

  return (
    <section id="leistungen" className="py-20 lg:py-28 bg-card">
      <div ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <span className="inline-block px-3 py-1 bg-primary-pale text-primary text-xs uppercase tracking-wider rounded-sm mb-4">
            LEISTUNGEN
          </span>
          <h2 className="text-3xl lg:text-4xl text-balance">
            Alles aus <em className="text-primary font-serif italic">einer Hand</em>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.number}
              className="scroll-animate group bg-background border border-border p-8 rounded-sm hover:border-primary transition-all duration-300"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Number */}
              <span className="text-4xl font-serif text-accent/40 group-hover:text-accent transition-colors">
                {service.number}
              </span>

              {/* Title */}
              <h3 className="text-xl mt-4 mb-3">{service.title}</h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
