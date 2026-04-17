const trustItems = [
  "Kein Abo, kein Vertrag",
  "Lieferung in 4–7 Werktagen",
  "DSGVO-konform",
  "Inkl. 1 Jahr Support",
  "Lokaler Ansprechpartner, Oldenburg",
];

export function TrustBanner() {
  return (
    <section className="bg-primary py-4">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {trustItems.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-primary-foreground text-sm"
            >
              <svg
                className="w-4 h-4 flex-shrink-0"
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
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
