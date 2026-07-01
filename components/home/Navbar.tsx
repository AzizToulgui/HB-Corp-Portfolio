"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/92 backdrop-blur-xl border-b border-border"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 relative flex items-center justify-center">
            <div className="absolute inset-0 border border-primary rotate-45" />
            <div className="absolute inset-1.5 bg-primary rotate-45" />
          </div>
          <span className="font-display text-base font-bold tracking-[0.18em] text-foreground">
            HB CORP<span className="text-primary">.</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {["Services", "Work", "Global", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200 tracking-[0.22em] uppercase font-medium"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase border border-primary text-primary px-5 py-2.5 hover:bg-primary hover:text-background transition-all duration-200"
        >
          Start a Project
        </a>

        <button
          className="md:hidden text-foreground p-1"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border px-8 py-8 flex flex-col gap-6">
          {["Services", "Work", "Global", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-lg font-medium text-foreground tracking-wide"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
