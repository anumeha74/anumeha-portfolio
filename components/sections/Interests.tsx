"use client";

import { motion } from "framer-motion";
import { interests } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Interests() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="interests">
      <div className="grid gap-16 md:grid-cols-2">
        {/* Dogs section */}
        <div>
          <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl">
            {interests.dogs.heading}
          </h2>
          <p className="mt-3 text-text-secondary">
            {interests.dogs.description}
          </p>

          <div className="mt-8 flex aspect-video items-center justify-center rounded-2xl border border-border/50 bg-surface/50">
            <div className="text-center">
              <span className="text-5xl">🐕‍🦺</span>
              <p className="mt-2 text-sm text-text-muted">
                Furry friends gallery
              </p>
            </div>
          </div>
        </div>

        {/* Books section */}
        <div>
          <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl">
            📚 {interests.books.heading}
          </h2>
          <p className="mt-3 text-text-secondary">
            {interests.books.description}
          </p>

          <motion.div
            className="mt-8 flex flex-wrap gap-2"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={
              prefersReducedMotion
                ? undefined
                : { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }
            }
          >
            {interests.books.list.map((book, i) => {
              const colors = [
                "border-accent-coral/20 bg-accent-coral/5 text-accent-coral hover:bg-accent-coral/10",
                "border-accent-violet/20 bg-accent-violet/5 text-accent-violet hover:bg-accent-violet/10",
                "border-accent-teal/20 bg-accent-teal/5 text-accent-teal hover:bg-accent-teal/10",
              ];
              return (
                <motion.div
                  key={book}
                  variants={
                    prefersReducedMotion
                      ? undefined
                      : {
                          hidden: { opacity: 0, scale: 0.8 },
                          visible: {
                            opacity: 1,
                            scale: 1,
                            transition: { duration: 0.3, ease: "easeOut" },
                          },
                        }
                  }
                >
                  <Badge
                    variant="outline"
                    className={`cursor-default px-3 py-1.5 text-sm font-normal transition-colors ${colors[i % colors.length]}`}
                  >
                    {book}
                  </Badge>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
