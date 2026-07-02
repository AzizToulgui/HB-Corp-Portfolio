"use client";

import { motion } from "motion/react";
import { Globe } from "@/components/ui/cobe-globe";
import { COUNTRIES } from "@/components/home/data";

const TUNISIA = { lat: 36.8, lon: 10.18 };

const markers = [
  {
    id: "TN",
    location: [TUNISIA.lat, TUNISIA.lon] as [number, number],
    label: "Tunisia",
  },
  ...COUNTRIES.map((c) => ({
    id: c.code,
    location: [c.lat, c.lon] as [number, number],
    label: c.name,
  })),
];

const arcs = COUNTRIES.map((c) => ({
  id: `TN-${c.code}`,
  from: [TUNISIA.lat, TUNISIA.lon] as [number, number],
  to: [c.lat, c.lon] as [number, number],
}));

export default function GlobeSection() {
  return (
    <section
      id="global"
      className="bg-card/15 border-y border-border py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center gap-3 mb-16">
          <div className="w-8 h-px bg-primary" />
          <span className="font-mono text-[10px] text-primary tracking-[0.32em] uppercase">
            Global Reach
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 xl:gap-20 items-center">
          <div className="lg:col-span-3 flex justify-center">
            <motion.div
              className="relative w-full max-w-[480px]"
              initial={{ opacity: 0, scale: 0.82 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="absolute rounded-full border border-primary/[0.07]"
                style={{
                  inset: "-40px",
                  animation: "spin-slow 50s linear infinite",
                }}
              />
              <div
                className="absolute rounded-full border border-primary/[0.05]"
                style={{
                  inset: "-72px",
                  animation: "spin-slow 80s linear infinite reverse",
                }}
              />
              <div className="border border-border bg-background/30 backdrop-blur p-1">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border">
                  <div className="w-2 h-2 rounded-full bg-border" />
                  <div className="w-2 h-2 rounded-full bg-border" />
                  <div className="w-2 h-2 rounded-full bg-primary/40" />
                  <span className="font-mono text-[9px] text-muted-foreground/50 ml-2 tracking-wider">
                    HB Corp.globe — live
                  </span>
                </div>
                <Globe
                  markers={markers}
                  arcs={arcs}
                  dark={1}
                  mapBrightness={32}
                  baseColor={[0.055, 0.055, 0.063]}
                  markerColor={[0.784, 0.659, 0.294]}
                  arcColor={[0.784, 0.659, 0.294]}
                  glowColor={[0.784, 0.659, 0.294]}
                  markerSize={0.028}
                  speed={0.0025}
                  theta={0.15}
                />
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              Trusted across
              <br />
              <span className="text-primary italic">12 nations</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-10 leading-relaxed max-w-xs">
              From Silicon Valley to Singapore — our solutions power businesses
              in the most competitive markets on earth.
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3.5">
              {COUNTRIES.map((country, i) => (
                <motion.div
                  key={country.code}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.055, duration: 0.4 }}
                  className="flex items-center gap-2.5 group cursor-default"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors duration-200 shrink-0" />
                  <span className="font-mono text-[10px] text-muted-foreground group-hover:text-foreground/80 transition-colors duration-200 tracking-wider uppercase">
                    {country.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
