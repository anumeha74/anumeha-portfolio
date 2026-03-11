"use client";

import { motion } from "framer-motion";
import { contact } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/button";
import { GradientOrb } from "@/components/ui/GradientOrb";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Mail, ExternalLink } from "lucide-react";

export function Contact() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="contact" className="relative overflow-hidden">
      <GradientOrb
        color="var(--accent-violet)"
        size="500px"
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
      />

      <div className="relative z-10 text-center">
        <motion.h2
          className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl"
          style={{
            background:
              "linear-gradient(135deg, var(--accent-coral), var(--accent-violet))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {contact.heading}
        </motion.h2>

        <motion.p
          className="mx-auto mt-4 max-w-md text-lg text-text-secondary"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          {contact.subtext}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          <a href={`mailto:${contact.email}`}>
            <Button
              size="lg"
              className="gap-2 bg-accent-coral px-6 text-background hover:bg-accent-coral/90"
            >
              <Mail className="h-4 w-4" />
              {contact.email}
            </Button>
          </a>
        </motion.div>

        <motion.div
          className="mt-6 flex items-center justify-center gap-6"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          {contact.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent-coral"
            >
              {link.label}
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
