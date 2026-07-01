"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/components/home/data";

export default function ServicesSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" className="max-w-7xl mx-auto px-8 py-32">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-px bg-primary" />
          <span className="font-mono text-[10px] text-primary tracking-[0.32em] uppercase">
            What We Do
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
          Our Services
        </h2>
      </div>

      <div className="border-t border-border">
        {SERVICES.map((svc, i) => (
          <motion.div
            key={svc.n}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            className={`relative group border-b border-border py-8 px-0 grid grid-cols-12 items-center gap-4 cursor-pointer transition-all duration-300 ${
              hovered === i ? "bg-card/50" : ""
            }`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div
              className={`absolute left-0 top-0 bottom-0 w-0.5 bg-primary transition-all duration-300 ${
                hovered === i ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="col-span-1 pl-4">
              <span
                className={`font-mono text-sm transition-colors duration-200 ${
                  hovered === i ? "text-primary" : "text-muted-foreground/40"
                }`}
              >
                {svc.n}
              </span>
            </div>

            <div className="col-span-5 sm:col-span-4">
              <span
                className={`font-display text-lg md:text-xl font-semibold transition-colors duration-200 ${
                  hovered === i ? "text-primary" : "text-foreground"
                }`}
              >
                {svc.title}
              </span>
            </div>

            <div className="col-span-5 sm:col-span-6 hidden sm:block">
              <span className="text-xs text-muted-foreground leading-relaxed">
                {svc.desc}
              </span>
            </div>

            <div className="col-span-1 flex justify-end pr-4">
              <ArrowUpRight
                size={17}
                className={`text-primary/50 transition-all duration-200 ${
                  hovered === i
                    ? "text-primary translate-x-0.5 -translate-y-0.5"
                    : ""
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
