"use client";

import { hero } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GradientOrb } from "@/components/ui/GradientOrb";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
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
        <p className="mb-4 text-lg text-text-secondary md:text-xl">
          {hero.greeting}
        </p>

        <h1 className="font-heading text-5xl font-bold leading-tight tracking-tight text-text-primary md:text-7xl lg:text-8xl">
          {hero.name}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
          {hero.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
        </div>
      </div>
    </section>
  );
}
