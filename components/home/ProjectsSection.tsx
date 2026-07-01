"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/components/home/data";

export default function ProjectsSection() {
  return (
    <section
      id="work"
      className="py-24 bg-card/10 border-y border-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-8 mb-12">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-px bg-primary" />
          <span className="font-mono text-[10px] text-primary tracking-[0.32em] uppercase">
            Selected Work
          </span>
        </div>
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Case Studies
          </h2>
          <a
            href="#"
            className="hidden sm:flex items-center gap-2 text-xs text-primary hover:text-accent transition-colors duration-200 font-medium tracking-wider uppercase"
          >
            All projects <ArrowRight size={13} />
          </a>
        </div>
      </div>

      <div
        className="flex gap-5 px-8 overflow-x-auto pb-4"
        style={
          {
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          } as React.CSSProperties
        }
      >
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.09, duration: 0.5 }}
            className="shrink-0 w-[300px] bg-card border border-border group cursor-pointer hover:border-primary/50 transition-all duration-300"
          >
            <div className="h-44 relative overflow-hidden bg-secondary flex items-center justify-center">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <span
                className="font-display text-8xl font-bold select-none"
                style={{ color: project.accent, opacity: 0.12 }}
              >
                0{i + 1}
              </span>
              <div className="absolute top-3 right-3 font-mono text-[9px] text-primary/70 bg-background/50 backdrop-blur px-2 py-1 border border-border">
                {project.year}
              </div>
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
              <div
                className="absolute bottom-0 left-0 h-0.5"
                style={{
                  width: "60%",
                  backgroundImage: `linear-gradient(to right, transparent, ${project.accent}60)`,
                }}
              />
            </div>

            <div className="p-6">
              <div className="font-mono text-[9px] text-muted-foreground mb-2 tracking-wider uppercase">
                {project.client}
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-200">
                {project.name}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[9px] px-2 py-1 border border-border text-muted-foreground/70 tracking-wider uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
