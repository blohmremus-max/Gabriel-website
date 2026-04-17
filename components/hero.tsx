"use client";

import { useState } from "react";

const industries = [
  "Gartenbau",
  "Physiotherapie",
  "Steuerberatung",
  "Arztpraxis",
  "Kanzlei",
];

const stats = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    value: "12+",
    label: "Projekte abgeschlossen",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    value: "4–7",
    label: "Tage Lieferzeit",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    value: "100%",
    label: "Kundenzufriedenheit",
  },
];

export function Hero() {
  const [activeIndustry, setActiveIndustry] = useState(0);

  return (
    <section className="min-h-screen pt-20 lg:pt-0 flex items-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-pale text-primary text-sm rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Webdesign · Oldenburg & deutschlandweit
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl lg:text-5xl xl:text-6xl leading-tight text-balance animate-fade-up-delay-1">
              Websites, die{" "}
              <em className="text-primary not-italic font-serif italic">Vertrauen</em>{" "}
              schaffen.
            </h1>

            {/* Divider with text */}
            <div className="flex items-center gap-4 animate-fade-up-delay-2">
              <div className="h-px w-12 bg-accent"></div>
              <span className="text-sm text-muted-foreground">Für lokale Fachleute</span>
            </div>

            {/* Subline */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg animate-fade-up-delay-2">
              Ich baue professionelle Webseiten für Gärtner, Praxen und Beratungsbüros — klar, schnell und ohne Agentur-Aufpreis.
            </p>

            {/* Industry Pills */}
            <div className="flex flex-wrap gap-2 animate-fade-up-delay-3">
              {industries.map((industry, index) => (
                <button
                  key={industry}
                  onClick={() => setActiveIndustry(index)}
                  className={`px-4 py-2 text-sm rounded-sm transition-all ${
                    activeIndustry === index
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground border border-border hover:border-primary"
                  }`}
                >
                  {industry}
                </button>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-4">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm uppercase tracking-wider rounded-sm hover:bg-primary-light transition-colors"
              >
                Kostenlos beraten lassen
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#branchen"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-foreground text-sm border-b border-foreground hover:text-primary hover:border-primary transition-colors"
              >
                Referenzen ansehen
              </a>
            </div>
          </div>

          {/* Right Column - Stats Cards */}
          <div className="space-y-4 lg:pl-12">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="group bg-card border border-border p-6 rounded-sm flex items-center gap-5 hover:border-primary hover:translate-x-2 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-primary-pale flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-serif text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
