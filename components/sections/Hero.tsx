"use client";

import { motion } from "framer-motion";
import { hero } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GradientOrb } from "@/components/ui/GradientOrb";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" as const, delay },
});

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <FloatingShapes />
      <GradientOrb
        color="var(--accent-coral)"
        size="700px"
        className="-top-40 -right-40"
      />
      <GradientOrb
        color="var(--accent-violet)"
        size="500px"
        className="-bottom-32 -left-32"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-8">
        <motion.p
          className="mb-4 text-lg text-text-secondary md:text-xl"
          {...(prefersReducedMotion ? {} : fadeIn(0))}
        >
          {hero.greeting}
        </motion.p>

        <AnimatedText
          text={hero.name}
          as="h1"
          delay={0.2}
          className="font-heading text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl md:text-7xl lg:text-8xl"
        />

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg"
          {...(prefersReducedMotion ? {} : fadeIn(0.6))}
        >
          {hero.tagline}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
          {...(prefersReducedMotion ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.6, delay: 0.8 } })}
        >
          {hero.labels.map((label, i) => {
            const colors = [
              "border-accent-coral/30 text-accent-coral bg-accent-coral/10",
              "border-accent-violet/30 text-accent-violet bg-accent-violet/10",
              "border-accent-teal/30 text-accent-teal bg-accent-teal/10",
            ];
            return (
              <Badge
                key={label}
                variant="outline"
                className={`px-3 py-1 text-xs font-medium ${colors[i % colors.length]}`}
              >
                {label}
              </Badge>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          {...(prefersReducedMotion ? {} : fadeIn(1.0))}
        >
          <a href={hero.cta.primary.href}>
            <Button
              size="lg"
              className="bg-accent-coral px-6 text-background hover:bg-accent-coral/90"
            >
              {hero.cta.primary.text}
            </Button>
          </a>
          <a href={hero.cta.secondary.href}>
            <Button
              size="lg"
              variant="outline"
              className="border-border/50 px-6 text-text-primary hover:bg-surface hover:text-text-primary"
            >
              {hero.cta.secondary.text}
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
