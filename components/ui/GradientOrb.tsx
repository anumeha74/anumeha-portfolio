"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface GradientOrbProps {
  color?: string;
  size?: string;
  className?: string;
}

export function GradientOrb({
  color = "var(--accent-coral)",
  size = "600px",
  className,
}: GradientOrbProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "pointer-events-none absolute rounded-full opacity-20 blur-[120px]",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              scale: [1, 1.05, 0.98, 1.03, 1],
              opacity: [0.2, 0.25, 0.18, 0.22, 0.2],
            }
      }
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
