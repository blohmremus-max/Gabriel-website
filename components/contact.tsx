"use client";

import { useState, type FormEvent } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const infoItems = [
  { label: "Format", value: "Video- oder Telefongespräch" },
  { label: "Dauer", value: "30 Minuten" },
  { label: "Kosten", value: "Kostenlos" },
  { label: "Standort", value: "Oldenburg & deutschlandweit" },
  { label: "Reaktionszeit", value: "Innerhalb von 24h" },
];

const branches = [
  "Gartenbau & Landschaftspflege",
  "Physiotherapie & Heilpraxis",
  "Steuerberatung & Buchhaltung",
  "Recht & Kanzlei",
  "Sonstiges",
];

export function Contact() {
  const ref = useScrollAnimation<HTMLElement>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      branch: formData.get('branch'),
      date: formData.get('date'),
      message: formData.get('message'),
    };
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSubmitted(true);
        (e.target as HTMLFormElement).reset();
      } else {
        setError("Etwas ist schiefgelaufen. Bitte versuche es erneut.");
      }
    } catch {
      setError("Etwas ist schiefgelaufen. Bitte versuche es erneut.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={ref} id="kontakt" className="py-20 lg:py-28 scroll-animate">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-3 py-1 bg-primary-pale text-primary text-xs uppercase tracking-wider rounded-sm mb-4">
                KONTAKT
              </span>
              <h2 className="text-3xl lg:text-4xl text-balance">
                Lass uns{" "}
                <em className="text-primary font-serif italic">sprechen</em>.
              </h2>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              In einem kurzen Gespräch besprechen wir dein Projekt, deine Ziele und ob ich der richtige Partner für dich bin. Unverbindlich und kostenlos.
            </p>

            {/* Info Table */}
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              {infoItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex justify-between py-4 px-6 ${
                    index < infoItems.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-card border border-border p-8 rounded-sm">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-primary-pale flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-primary"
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
                </div>
                <h3 className="text-xl mb-2">Nachricht gesendet!</h3>
                <p className="text-muted-foreground">
                  Ich melde mich innerhalb von 24 Stunden bei dir.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="Max Mustermann"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm mb-2">
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="max@beispiel.de"
                  />
                </div>

                {/* Branch */}
                <div>
                  <label htmlFor="branch" className="block text-sm mb-2">
                    Branche *
                  </label>
                  <select
                    id="branch"
                    name="branch"
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Bitte auswählen</option>
                    {branches.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div>
                  <label htmlFor="date" className="block text-sm mb-2">
                    Wunschtermin (optional)
                  </label>
                  <input
                    type="text"
                    id="date"
                    name="date"
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="z.B. nächste Woche Dienstag nachmittag"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm mb-2">
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Erzähl mir kurz von deinem Projekt..."
                  />
                </div>

                {/* Privacy */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    required
                    className="mt-1 w-4 h-4 accent-primary cursor-pointer"
                  />
                  <label htmlFor="privacy" className="text-sm text-muted-foreground">
                    Ich habe die{" "}
                    <button type="button" className="text-primary underline">
                      Datenschutzerklärung
                    </button>{" "}
                    gelesen und bin mit der Verarbeitung meiner Daten einverstanden. *
                  </label>
                </div>

                {/* Error */}
                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 bg-primary text-primary-foreground text-sm uppercase tracking-wider rounded-sm hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Wird gesendet..." : "Nachricht senden"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
