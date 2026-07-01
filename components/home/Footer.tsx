export default function Footer() {
  return (
    <footer className="border-t border-border px-8 py-14 bg-card/10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-12">
        <div className="shrink-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-6 relative flex items-center justify-center">
              <div className="absolute inset-0 border border-primary rotate-45" />
              <div className="absolute inset-1.5 bg-primary rotate-45" />
            </div>
            <span className="font-display text-sm font-bold tracking-[0.2em]">
              HB CORP<span className="text-primary">.</span>
            </span>
          </div>
          <p className="font-mono text-[10px] text-muted-foreground/60 max-w-[180px] leading-relaxed tracking-wide">
            Building the infrastructure of tomorrow, today.
          </p>
        </div>

        <div className="flex flex-wrap gap-12">
          {[
            {
              label: "Services",
              items: [
                "Custom Dev",
                "Cloud Arch",
                "AI & ML",
                "APIs",
                "UX Design",
              ],
            },
            {
              label: "Company",
              items: ["About", "Work", "Blog", "Careers", "Press"],
            },
            {
              label: "Connect",
              items: ["hello@hbcorp.com", "LinkedIn", "GitHub", "Twitter"],
            },
          ].map((col) => (
            <div key={col.label}>
              <div className="font-mono text-[9px] text-primary tracking-[0.28em] uppercase mb-4">
                {col.label}
              </div>
              {col.items.map((item) => (
                <div
                  key={item}
                  className="font-mono text-[10px] text-muted-foreground/60 hover:text-foreground/80 cursor-pointer transition-colors duration-200 mb-2.5 tracking-wide"
                >
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="font-mono text-[9px] text-muted-foreground/40 tracking-wide text-right shrink-0">
          © 2024 HB Corp
          <br />
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
