"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Quote } from "lucide-react";

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="testimonials">
      <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
        Kind Words
      </h2>
      <p className="mt-3 text-text-secondary">
        What people say about working with me
      </p>

      <motion.div
        className={`mt-12 grid gap-8 ${testimonials.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-2xl"}`}
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={
          prefersReducedMotion
            ? undefined
            : { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }
        }
      >
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={i}
            variants={
              prefersReducedMotion
                ? undefined
                : {
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: "easeOut" },
                    },
                  }
            }
          >
            <Card className="h-full border-border/50 bg-surface/50 transition-all duration-300 hover:border-accent-coral/20 hover:shadow-lg hover:shadow-accent-coral/5">
              <CardContent className="flex h-full flex-col p-6">
                <Quote className="mb-4 h-5 w-5 text-accent-coral/40" />
                <blockquote className="flex-1 text-base leading-relaxed text-text-secondary italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-6 border-t border-border/50 pt-4">
                  <p className="text-sm font-medium text-text-primary">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
