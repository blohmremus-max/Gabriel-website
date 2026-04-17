"use client";

import { useScrollAnimationMultiple } from "@/hooks/use-scroll-animation";

const industries = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    category: "GARTEN & LANDSCHAFT",
    title: "Gartenbau & Landschaftspflege",
    description: "Damit Kunden dich finden, bevor sie jemand anderen anrufen.",
    tags: ["Terminbuchung", "Google Maps", "Vorher-Nachher"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    category: "GESUNDHEIT",
    title: "Physiotherapie & Heilpraxis",
    description: "Eine Praxis-Seite, die Vertrauen schafft bevor der Patient anruft.",
    tags: ["Online-Termine", "Behandlungen", "Datenschutz"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    category: "FINANZEN",
    title: "Steuerberatung & Buchhaltung",
    description: "Kompetenz digital vermitteln, ohne Kanzlei-Kälte.",
    tags: ["Mandantenportal", "Leistungen", "Seriosität"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    category: "RECHT",
    title: "Recht & Kanzlei",
    description: "Autorität und Vertrauen, von der ersten Sekunde an.",
    tags: ["Fachgebiete", "Erstberatung", "Diskretion"],
  },
];

export function Industries() {
  const containerRef = useScrollAnimationMultiple();

  return (
    <section id="branchen" className="py-20 lg:py-28">
      <div ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <span className="inline-block px-3 py-1 bg-primary-pale text-primary text-xs uppercase tracking-wider rounded-sm mb-4">
            BRANCHEN
          </span>
          <h2 className="text-3xl lg:text-4xl text-balance">
            Spezialisiert auf <em className="text-primary font-serif italic">lokale Fachleute</em>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {industries.map((industry, index) => (
            <div
              key={industry.title}
              className="scroll-animate group bg-card border border-border p-8 rounded-sm hover:border-primary transition-all duration-300"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-full bg-primary-pale flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {industry.icon}
              </div>

              {/* Category */}
              <span className="text-xs tracking-wider text-muted-foreground">
                {industry.category}
              </span>

              {/* Title */}
              <h3 className="text-xl lg:text-2xl mt-2 mb-3">{industry.title}</h3>

              {/* Description */}
              <p className="text-muted-foreground mb-6">{industry.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {industry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-background text-sm text-muted-foreground border border-border rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
