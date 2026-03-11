"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TimelineCard } from "@/components/ui/TimelineCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function WorkExperience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="work">
      <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
        Work Experience
      </h2>
      <p className="mt-3 text-text-secondary">
        Building empathy-driven products through research
      </p>

      <motion.div
        className="mt-12"
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={
          prefersReducedMotion
            ? undefined
            : { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }
        }
      >
        {experience.map((item, i) => (
          <motion.div
            key={item.company}
            variants={
              prefersReducedMotion
                ? undefined
                : {
                    hidden: { opacity: 0, x: -20 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.5, ease: "easeOut" },
                    },
                  }
            }
          >
            <TimelineCard
              company={item.company}
              role={item.role}
              duration={item.duration}
              bullets={item.bullets}
              isLast={i === experience.length - 1}
            />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
