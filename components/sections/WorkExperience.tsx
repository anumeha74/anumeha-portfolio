"use client";

import { experience } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TimelineCard } from "@/components/ui/TimelineCard";

export function WorkExperience() {
  return (
    <SectionWrapper id="work">
      <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
        Work Experience
      </h2>
      <p className="mt-3 text-text-secondary">
        Building empathy-driven products through research
      </p>

      <div className="mt-12">
        {experience.map((item, i) => (
          <TimelineCard
            key={item.company}
            company={item.company}
            role={item.role}
            duration={item.duration}
            bullets={item.bullets}
            isLast={i === experience.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
