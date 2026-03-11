"use client";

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
  return (
    <div
      className={cn(
        "pointer-events-none absolute rounded-full opacity-20 blur-[120px]",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
    />
  );
}
