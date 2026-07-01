import { TICKER_ITEMS } from "@/components/home/data";

export default function MarqueeTicker() {
  return (
    <section className="border-y border-border py-3.5 overflow-hidden bg-card/25">
      <div
        style={{
          animation: "marquee 28s linear infinite",
          display: "flex",
          width: "max-content",
        }}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span
            key={i}
            className="font-mono text-[10px] text-muted-foreground/60 tracking-[0.25em] uppercase mx-8 flex items-center gap-8 whitespace-nowrap"
          >
            {item}
            <span className="text-primary/35 text-xs">◆</span>
          </span>
        ))}
      </div>
    </section>
  );
}
