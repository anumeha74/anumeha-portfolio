"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TimelineCardProps {
  company: string;
  role: string;
  duration: string;
  bullets: string[];
  isLast?: boolean;
}

export function TimelineCard({
  company,
  role,
  duration,
  bullets,
  isLast = false,
}: TimelineCardProps) {
  return (
    <div className="relative flex gap-4 sm:gap-6 md:gap-8">
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <div className="h-3 w-3 shrink-0 rounded-full border-2 border-accent-coral bg-background" />
        {!isLast && (
          <div className="w-px grow bg-gradient-to-b from-accent-coral/40 to-accent-violet/20" />
        )}
      </div>

      {/* Card content */}
      <motion.div
        className="mb-8 w-full"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <Card className="border-border/50 bg-surface/50 backdrop-blur-sm transition-all duration-300 hover:border-accent-coral/20 hover:bg-surface/80 hover:shadow-lg hover:shadow-accent-coral/5">
          <CardContent className="p-5 md:p-6">
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {company}
                </h3>
                <p className="text-sm text-text-secondary">{role}</p>
              </div>
              <Badge
                variant="outline"
                className="w-fit border-accent-violet/30 bg-accent-violet/10 text-xs text-accent-violet"
              >
                {duration}
              </Badge>
            </div>
            <ul className="space-y-2">
              {bullets.map((bullet, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-sm leading-relaxed text-text-secondary"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-teal/60" />
                  {bullet}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
