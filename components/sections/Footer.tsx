import { siteConfig, contact } from "@/lib/data";
import { Separator } from "@/components/ui/separator";
import { Mail, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Separator className="mb-8 bg-border/50" />
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Designed &
            built with care.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${contact.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-text-muted transition-colors hover:text-accent-coral"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={contact.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-text-muted transition-colors hover:text-accent-coral"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
