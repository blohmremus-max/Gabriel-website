"use client";

import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const checkmarks = [
  "Du sprichst immer direkt mit mir",
  "Keine Agentur-Aufschläge",
  "Ich sage dir ehrlich, wenn ich nicht der Richtige bin",
  "Kein Bullshit-Marketing",
];

export function HonestSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} className="bg-foreground py-20 lg:py-28 scroll-animate">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs uppercase tracking-wider rounded-sm">
              KEIN AGENTUR-TALK
            </span>
            <h2 className="text-3xl lg:text-4xl text-card leading-tight text-balance">
              Ich bin{" "}
              <em className="text-accent not-italic font-serif italic">ein Mensch</em>,
              {" "}kein Team.
            </h2>
            <p className="text-card/70 leading-relaxed">
              Als Solo-Freelancer bekommst du bei mir direkten Draht ohne Umwege. Keine Account-Manager, keine Projektleiter, keine endlosen E-Mail-Ketten. Du sprichst mit mir — und ich kümmere mich um alles.
            </p>
            <p className="text-card/70 leading-relaxed">
              Das bedeutet: schnellere Entscheidungen, persönlichere Betreuung und transparente Kommunikation. Ohne Overhead, ohne versteckte Kosten.
            </p>
          </div>

          {/* Right Column - Card */}
          <div className="bg-foreground/50 border border-card/10 p-8 rounded-sm">
            <ul className="space-y-4">
              {checkmarks.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3 h-3 text-primary-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-card">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
