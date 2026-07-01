"use client";

import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HackerBackground } from "@/components/ui/hacker-background";

const lines = [
  { text: "WE BUILD", cls: "text-foreground" },
  { text: "BEYOND", cls: "text-primary italic" },
  { text: "LIMITS", cls: "text-foreground" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Hacker rain — gold tinted at readable opacity */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <HackerBackground color="#c8a84b" fontSize={13} speed={0.7} />
      </div>

      {/* Dot grid on top for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(200,168,75,0.18) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          animation: "bg-pulse 6s ease-in-out infinite",
        }}
      />

      {/* Radial vignette to keep center text clean */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, transparent 30%, rgba(13,13,15,0.75) 100%)",
        }}
      />

      <motion.div
        className="absolute -right-48 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-primary/18 pointer-events-none"
        animate={{ opacity: [0.18, 0.35, 0.18] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-primary/10 pointer-events-none"
        animate={{ opacity: [0.1, 0.22, 0.1] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full border border-primary/6 pointer-events-none" />

      <div
        className="absolute top-28 right-12 xl:right-48 hidden xl:block pointer-events-none"
        style={{ animation: "float-a 5s ease-in-out infinite" }}
      >
        <div className="bg-card/85 backdrop-blur border border-border p-4 font-mono text-[11px] text-primary/65 leading-relaxed max-w-[220px]">
          <span className="text-muted-foreground/70">// orchestrate</span>
          <br />
          <span className="text-primary/50">const</span> pipeline ={" "}
          <span className="text-foreground/50">async</span> (ctx) =&gt; {"{"}
          <br />
          &nbsp;&nbsp;await validate(ctx)
          <br />
          &nbsp;&nbsp;await transform(ctx)
          <br />
          &nbsp;&nbsp;return deploy(ctx)
          <br />
          {"}"}
        </div>
      </div>

      <div
        className="absolute bottom-44 right-24 xl:right-52 hidden xl:block pointer-events-none"
        style={{ animation: "float-b 6.5s ease-in-out infinite" }}
      >
        <div className="bg-card/85 backdrop-blur border border-border p-4 font-mono text-[11px] text-primary/65 leading-relaxed max-w-[200px]">
          <span className="text-foreground/40">✓</span>{" "}
          <span className="text-primary/70">Build complete</span>
          <br />
          <span className="text-foreground/40">✓</span>{" "}
          <span className="text-muted-foreground/60">99.9% uptime</span>
          <br />
          <span className="text-foreground/40">↑</span>{" "}
          <span className="text-muted-foreground/60">Deploying v4.2.1</span>
          <br />
          <span className="text-primary/40">_▌</span>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 pt-24 w-full">
        <motion.div
          className="flex items-center gap-3 mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-10 h-px bg-primary" />
          <span className="font-mono text-[10px] text-primary tracking-[0.35em] uppercase">
            Software Development Studio — Est. 2016
          </span>
        </motion.div>

        <div className="mb-10">
          {lines.map((line, i) => (
            <div key={line.text} className="overflow-hidden leading-none">
              <motion.h1
                initial={{ y: "108%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.25 + i * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`font-display font-bold leading-none tracking-tight ${line.cls} ${
                  i === 1
                    ? "text-[clamp(4.5rem,14vw,11.5rem)]"
                    : "text-[clamp(3.5rem,10.5vw,8.5rem)]"
                }`}
              >
                {line.text}
              </motion.h1>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.85, ease: "easeOut" }}
          className="origin-left w-36 h-px bg-primary mb-10"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-8 "
        >
          <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
            We craft digital infrastructure that transforms industries — from
            idea to global scale, with zero compromise.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href="#services"
              className="group flex items-center gap-2.5 bg-primary text-background px-6 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-200"
            >
              Our Services
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
            <a
              href="#work"
              className="text-xs font-medium text-foreground/50 hover:text-primary transition-colors duration-200 tracking-[0.2em] uppercase border-b border-transparent hover:border-primary pb-0.5"
            >
              View Work
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={15} className="text-primary/60" />
        </motion.div>
        <span className="font-mono text-[9px] text-muted-foreground/50 tracking-[0.3em] uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
