"use client";

import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  narrow?: boolean;
}

export function SectionWrapper({
  id,
  className,
  children,
  narrow = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24 lg:py-28",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto px-6 md:px-8",
          narrow ? "max-w-3xl" : "max-w-6xl"
        )}
      >
        {children}
      </div>
    </section>
  );
}
