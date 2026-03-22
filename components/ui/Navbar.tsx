"use client";

import { useEffect, useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { navLinks, resumeLink } from "@/lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const sectionIds = useMemo(
    () => navLinks.map((l) => l.href.replace("#", "")),
    []
  );
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/50 bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <a
          href="#hero"
          className="font-heading text-lg font-semibold text-text-primary transition-colors hover:text-accent-coral"
        >
          Anumeha<span className="text-accent-coral">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors",
                activeId === link.href.replace("#", "")
                  ? "text-accent-coral"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {link.label}
            </a>
          ))}
          <a href={resumeLink} target="_blank" rel="noopener noreferrer">
            <Button
              size="sm"
              className="bg-accent-coral text-background hover:bg-accent-coral/90"
            >
              Resume
            </Button>
          </a>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
