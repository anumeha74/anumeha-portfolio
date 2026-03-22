"use client";

import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CaseStudies() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="cases">
      <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
        Case Studies
      </h2>
      <p className="mt-3 text-text-secondary">
        A closer look at how research shaped product decisions
      </p>

      <motion.div
        className="mt-12 grid gap-8 md:grid-cols-3"
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={
          prefersReducedMotion
            ? undefined
            : { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }
        }
      >
        {caseStudies.map((study) => (
          <motion.div
            key={study.title}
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
            <Card className="h-full border-border/50 bg-surface/50 transition-all duration-300 hover:border-accent-violet/20 hover:bg-surface/80 hover:shadow-lg hover:shadow-accent-violet/5">
              <CardContent className="flex h-full flex-col p-6">
                <Badge
                  variant="outline"
                  className="mb-4 w-fit border-accent-violet/20 bg-accent-violet/5 text-accent-violet"
                >
                  {study.company}
                </Badge>

                <h3 className="font-heading text-xl font-semibold text-text-primary">
                  {study.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
                  {study.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {study.methods.map((method) => (
                    <Badge
                      key={method}
                      variant="outline"
                      className="border-border/50 bg-transparent text-xs font-normal text-text-muted"
                    >
                      {method}
                    </Badge>
                  ))}
                </div>

                <div className="mt-5 border-t border-border/50 pt-4">
                  <p className="text-sm font-medium text-accent-teal">
                    {study.outcome}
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
