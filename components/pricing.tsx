"use client";

import { useScrollAnimationMultiple } from "@/hooks/use-scroll-animation";

export function Pricing() {
  const containerRef = useScrollAnimationMultiple();

  return (
    <section id="preise" className="py-20 lg:py-28">
      <div ref={containerRef} className="max-w-2xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <span className="inline-block px-3 py-1 bg-primary-pale text-primary text-xs uppercase tracking-wider rounded-sm mb-4">
            PREIS
          </span>
          <h2 className="text-3xl lg:text-4xl text-balance">
            Faire Preise, <em className="text-primary font-serif italic">keine Überraschungen</em>
          </h2>
        </div>

        {/* Single Card */}
        <div className="scroll-animate bg-card border border-primary p-8 lg:p-10 rounded-sm">
          {/* Plan Name */}
          <div className="text-center mb-8">
            <h3 className="text-xl mb-2">Website-Komplettpaket</h3>
            <p className="text-sm text-muted-foreground">Alles, was du für deinen Online-Auftritt brauchst</p>
          </div>

          {/* Price */}
          <div className="text-center mb-10">
            <span className="text-sm text-muted-foreground">ab</span>
            <span className="text-5xl lg:text-6xl font-serif ml-2">779</span>
            <span className="text-xl ml-1">€</span>
            <span className="text-sm text-muted-foreground ml-2">(einmalig)</span>
          </div>

          {/* Features */}
          <ul className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              "Responsive Design",
              "Kontaktformular",
              "DSGVO-konform",
              "SEO-Grundoptimierung",
              "Google Business Setup",
              "12 Monate Support",
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <svg
                  className="w-4 h-4 text-primary flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#kontakt"
            className="block text-center px-6 py-4 bg-primary text-primary-foreground text-sm uppercase tracking-wider rounded-sm transition-colors hover:bg-primary-light"
          >
            Jetzt anfragen
          </a>
        </div>
      </div>
    </section>
  );
}
