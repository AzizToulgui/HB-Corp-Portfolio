"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronRight } from "lucide-react";
import { useScroll, motion } from "motion/react";
import BackgroundScene from "@/components/ui/aurora-section-hero";

export function HeroSection() {
  return (
    <>
      <HeroHeader />
      <section className="relative overflow-x-hidden min-h-screen flex flex-col justify-center">
        {/* Aurora light-beam background */}
        <div className="absolute inset-0 overflow-hidden">
          <BackgroundScene beamCount={60} />
        </div>

        {/* Radial vignette — keeps centre content readable */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, transparent 25%, rgba(26,26,26,0.72) 100%)",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 w-full">
          <div className="mx-auto flex max-w-7xl flex-col px-6 lg:block lg:px-12">
            <div className="mx-auto max-w-lg text-center lg:ml-0 lg:max-w-full lg:text-left">
              <h1 className="max-w-2xl text-balance font-display font-bold text-5xl md:text-6xl xl:text-7xl leading-none">
                We Build
                <br />
                <span className="text-primary italic">Beyond</span>
                <br />
                Limits
              </h1>
              <p className="mt-8 max-w-2xl text-balance text-lg text-muted-foreground">
                Crafting digital infrastructure that transforms industries —
                from idea to global scale, with zero compromise.
              </p>
              <div className="mt-12 flex flex-col items-center justify-center gap-2 sm:flex-row lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full pl-5 pr-3 text-base bg-primary text-primary-foreground hover:bg-accent"
                >
                  <Link href="#services">
                    <span className="text-nowrap">Our Services</span>
                    <ChevronRight className="ml-1" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="h-12 rounded-full px-5 text-base hover:bg-white/5 text-foreground"
                >
                  <Link href="#contact">
                    <span className="text-nowrap">Start a Project</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Seamless fade into the next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, #1a1a1a)",
          }}
        />
      </section>
    </>
  );
}

const menuItems = [
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const HeroHeader = () => {
  const [menuState, setMenuState] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollYProgress } = useScroll();

  React.useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setScrolled(latest > 0.05);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <header>
      <nav
        data-state={menuState && "active"}
        className="group fixed z-20 w-full pt-2"
      >
        <div
          className={cn(
            "mx-auto max-w-7xl rounded-3xl px-6 transition-all duration-300 lg:px-12",
            scrolled &&
              "bg-background/80 backdrop-blur-xl border border-border/50",
          )}
        >
          <motion.div
            className={cn(
              "relative flex flex-wrap items-center justify-between gap-6 py-3 duration-200 lg:gap-0 lg:py-6",
              scrolled && "lg:py-4",
            )}
          >
            <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
              <Link
                href="/"
                aria-label="home"
                className="flex items-center gap-3"
              >
                <div className="w-7 h-7 relative flex items-center justify-center">
                  <div className="absolute inset-0 border border-primary rotate-45" />
                  <div className="absolute inset-1.5 bg-primary rotate-45" />
                </div>
                <span className="font-display text-base font-bold tracking-[0.18em] text-foreground">
                  HB CORP<span className="text-primary">.</span>
                </span>
              </Link>

              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
              </button>

              <div className="hidden lg:block">
                <ul className="flex gap-8 text-sm">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className="text-muted-foreground hover:text-primary block duration-150 tracking-[0.22em] uppercase text-xs font-medium"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-border p-6 shadow-2xl shadow-black/40 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuState(false)}
                        className="text-muted-foreground hover:text-primary block duration-150 font-medium"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                <Button
                  asChild
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-accent rounded-full px-5"
                >
                  <Link href="#contact">Start a Project</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </nav>
    </header>
  );
};
