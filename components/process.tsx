"use client";

import { useScrollAnimationMultiple } from "@/hooks/use-scroll-animation";

const steps = [
  {
    number: "01",
    title: "Gespräch",
    description: "Kostenloses 30-Min-Erstgespräch, um dein Projekt zu verstehen.",
  },
  {
    number: "02",
    title: "Angebot",
    description: "Konkretes Angebot mit allen Details innerhalb von 24 Stunden.",
  },
  {
    number: "03",
    title: "Design & Bau",
    description: "Entwurf zum Feedback, Änderungen inklusive bis du zufrieden bist.",
  },
  {
    number: "04",
    title: "Launch & Übergabe",
    description: "Alle Dateien gehören dir, und ich bleibe weiter erreichbar.",
  },
];

export function Process() {
  const containerRef = useScrollAnimationMultiple();

  return (
    <section id="prozess" className="py-20 lg:py-28 bg-foreground">
      <div ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs uppercase tracking-wider rounded-sm mb-4">
            ABLAUF
          </span>
          <h2 className="text-3xl lg:text-4xl text-card text-balance">
            So läuft es <em className="text-accent font-serif italic">ab</em>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`scroll-animate relative ${
                index < steps.length - 1 ? "lg:border-r lg:border-card/10" : ""
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Number */}
              <span className="text-6xl lg:text-7xl font-serif text-card/10">
                {step.number}
              </span>

              {/* Gold Dot */}
              <div className="absolute top-4 left-12 w-3 h-3 rounded-full bg-accent"></div>

              {/* Title */}
              <h3 className="text-xl text-card mt-2 mb-3">{step.title}</h3>

              {/* Description */}
              <p className="text-card/60 text-sm leading-relaxed pr-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
