"use client";

import { interests } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/badge";

export function Interests() {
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

          {/* Abstract dog illustration placeholder */}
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

          <div className="mt-8 flex flex-wrap gap-2">
            {interests.books.list.map((book, i) => {
              const colors = [
                "border-accent-coral/20 bg-accent-coral/5 text-accent-coral hover:bg-accent-coral/10",
                "border-accent-violet/20 bg-accent-violet/5 text-accent-violet hover:bg-accent-violet/10",
                "border-accent-teal/20 bg-accent-teal/5 text-accent-teal hover:bg-accent-teal/10",
              ];
              return (
                <Badge
                  key={book}
                  variant="outline"
                  className={`cursor-default px-3 py-1.5 text-sm font-normal transition-colors ${colors[i % colors.length]}`}
                >
                  {book}
                </Badge>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
