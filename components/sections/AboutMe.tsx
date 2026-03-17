"use client";

import Image from "next/image";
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
            <Image
              src={about.image}
              alt={about.heading}
              fill
              className="relative rounded-2xl object-cover"
              sizes="(max-width: 768px) 80vw, 320px"
              priority
            />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
