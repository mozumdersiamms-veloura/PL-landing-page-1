export function Ticker() {
  const items = [
    "QUALIFIED LEADS",
    "ONE CLIENT PER AREA",
    "NO ADS MANAGER",
    "BUILT FOR YOU",
    "QUALIFIED OPPORTUNITIES"
  ];

  return (
    <section className="bg-background py-8 border-y border-outline-variant/10 overflow-hidden relative z-20">
      <div className="flex whitespace-nowrap overflow-hidden">
        <div className="flex animate-marquee gap-8 items-center min-w-full shrink-0">
          {[...items, ...items, ...items].map((item, index) => (
            <div key={index} className="flex gap-8 items-center">
              <span className="font-label-sm text-on-surface-variant uppercase tracking-widest text-sm">{item}</span>
              <span className="text-primary font-bold">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
