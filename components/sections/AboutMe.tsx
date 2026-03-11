"use client";

import { motion } from "framer-motion";
import { about } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutMe() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="about">
      <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
        {about.heading}
      </h2>

      <div className="mt-12 grid gap-12 md:grid-cols-5">
        {/* Bio text — 3 cols */}
        <motion.div
          className="space-y-5 md:col-span-3"
          initial={prefersReducedMotion ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {about.bio.map((paragraph, i) => (
            <p
              key={i}
              className="text-base leading-relaxed text-text-secondary"
            >
              {paragraph}
            </p>
          ))}

          {/* Pull quote */}
          <blockquote className="border-l-2 border-accent-coral pl-4">
            <p className="font-heading text-lg font-medium leading-relaxed text-text-primary italic">
              {about.highlightPhrase}
            </p>
          </blockquote>
        </motion.div>

        {/* Photo placeholder — 2 cols */}
        <motion.div
          className="relative md:col-span-2"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-2xl bg-surface">
            {/* Geometric accent behind */}
            <div className="absolute -right-4 -bottom-4 h-full w-full rounded-2xl border border-accent-violet/20 bg-accent-violet/5" />
            <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-border/50 bg-surface">
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-accent-coral/10">
                  <span className="text-2xl">✨</span>
                </div>
                <p className="text-sm text-text-muted">Photo coming soon</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
