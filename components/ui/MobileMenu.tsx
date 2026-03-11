"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { navLinks, resumeLink } from "@/lib/data";
import { Menu } from "lucide-react";
import { useState } from "react";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        }
      />
      <SheetContent
        side="right"
        className="border-border/50 bg-background/95 backdrop-blur-xl"
      >
        <SheetHeader>
          <SheetTitle className="font-heading text-lg text-text-primary">
            Navigation
          </SheetTitle>
        </SheetHeader>
        <nav className="mt-8 flex flex-col gap-6 px-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-heading text-xl font-medium text-text-secondary transition-colors hover:text-accent-coral"
            >
              {link.label}
            </a>
          ))}
          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <Button className="w-full bg-accent-coral text-background hover:bg-accent-coral/90">
              Resume
            </Button>
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
