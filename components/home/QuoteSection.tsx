"use client";

import { motion } from "motion/react";

export default function QuoteSection() {
  return (
    <section className="border-b border-border py-24">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="font-display text-8xl text-primary/20 leading-none select-none mb-2">
            &ldquo;
          </div>
          <blockquote className="font-display text-3xl md:text-[2.6rem] font-bold italic text-foreground leading-tight mb-8">
            Software is never finished.
            <br />
            That&apos;s why we build for
            <br />
            <span className="text-primary">the future, not the deadline.</span>
          </blockquote>
          <div className="flex items-center justify-center gap-5">
            <div className="w-10 h-px bg-primary/60" />
            <span className="font-mono text-[9px] text-muted-foreground tracking-[0.3em] uppercase">
              HB Corp Manifesto
            </span>
            <div className="w-10 h-px bg-primary/60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
