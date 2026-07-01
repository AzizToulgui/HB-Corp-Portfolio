"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useCountUp } from "@/hooks/useCountUp";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const p = useCountUp(120, 2000, inView);
  const c = useCountUp(40, 2200, inView);
  const n = useCountUp(12, 1800, inView);

  return (
    <section id="about" ref={ref} className="max-w-7xl mx-auto px-8 py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <div className="flex items-center gap-3 mb-7">
            <div className="w-8 h-px bg-primary" />
            <span className="font-mono text-[10px] text-primary tracking-[0.32em] uppercase">
              About HB Corp
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight text-foreground mb-7">
            We don&apos;t build software.
            <br />
            <span className="text-primary italic">We build leverage.</span>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-5">
            HB Corp is a boutique software studio founded by engineers who
            refused ordinary. We partner with ambitious companies to design and
            build the systems that give them an unfair advantage — whether
            that&apos;s a proprietary data platform, an AI-driven engine, or a
            customer experience no competitor can replicate.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Small enough to care deeply. Experienced enough to execute
            flawlessly. Global enough to understand every market you&apos;re
            entering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-px bg-border">
          {[
            {
              count: p,
              suffix: "+",
              label: "Projects delivered",
              sub: "Across fintech, health, logistics & beyond",
            },
            {
              count: c,
              suffix: "+",
              label: "Global clients",
              sub: "From pre-seed startups to Fortune 500",
            },
            {
              count: n,
              suffix: "",
              label: "Countries reached",
              sub: "A genuinely global footprint",
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.14, duration: 0.55 }}
              className="bg-background p-8 group hover:bg-card/60 transition-colors duration-300 border-l-2 border-transparent hover:border-primary"
            >
              <div className="font-display text-6xl font-bold text-primary mb-2 tabular-nums">
                {stat.count}
                {stat.suffix}
              </div>
              <div className="text-foreground font-semibold text-sm mb-1">
                {stat.label}
              </div>
              <div className="text-muted-foreground text-xs">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
