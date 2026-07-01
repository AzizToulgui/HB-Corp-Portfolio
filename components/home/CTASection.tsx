"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative py-36 overflow-hidden border-t border-border"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-[22vw] font-bold text-foreground/[0.025] whitespace-nowrap">
          HB CORP
        </span>
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(200,168,75,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(200,168,75,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
        >
          <div className="flex items-center justify-center gap-5 mb-8">
            <div className="w-8 h-px bg-primary/60" />
            <span className="font-mono text-[9px] text-primary tracking-[0.35em] uppercase">
              Ready?
            </span>
            <div className="w-8 h-px bg-primary/60" />
          </div>

          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-7 leading-tight">
            Let&apos;s build
            <br />
            <span className="text-primary italic">something</span>
            <br />
            extraordinary.
          </h2>

          <p className="text-muted-foreground text-sm mb-12 max-w-md mx-auto leading-relaxed">
            Tell us what you&apos;re building. We&apos;ll tell you exactly how
            to make it unstoppable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:hello@hbcorp.com"
              className="group flex items-center gap-3 bg-primary text-background px-9 py-4 text-xs font-bold tracking-[0.22em] uppercase hover:bg-accent transition-colors duration-200"
            >
              Start the Conversation
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
            <a
              href="#"
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-[0.2em] uppercase border-b border-transparent hover:border-muted-foreground/40 pb-0.5"
            >
              Download Credentials
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
