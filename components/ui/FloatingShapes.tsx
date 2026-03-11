"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const shapes = [
  { size: 80, x: "10%", y: "20%", color: "var(--accent-coral)", duration: 25, delay: 0 },
  { size: 60, x: "80%", y: "15%", color: "var(--accent-violet)", duration: 30, delay: 2 },
  { size: 100, x: "70%", y: "70%", color: "var(--accent-teal)", duration: 35, delay: 4 },
  { size: 50, x: "20%", y: "75%", color: "var(--accent-coral)", duration: 28, delay: 1 },
  { size: 70, x: "50%", y: "40%", color: "var(--accent-violet)", duration: 32, delay: 3 },
];

interface FloatingShapesProps {
  className?: string;
}

export function FloatingShapes({ className }: FloatingShapesProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-15 blur-[80px]"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: shape.color,
          }}
          animate={{
            y: [0, -30, 10, -20, 0],
            x: [0, 15, -10, 20, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
}
