# CLAUDE.md

## Project
Personal portfolio website for Anumeha Jain, a UX Researcher.
See [docs/PRD.md](docs/PRD.md) for requirements and [docs/architecture.md](docs/architecture.md) for technical design.

## Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- Frontend only — no backend, no database, no API routes, no auth

## Structure
- `app/` — single page (layout.tsx, page.tsx, globals.css)
- `components/sections/` — Hero, WorkExperience, AboutMe, Interests, Contact, Footer
- `components/ui/` — shared components (Navbar, SectionWrapper, etc.) + shadcn/ui primitives
- `hooks/` — useScrollSpy, useReducedMotion
- `lib/data.ts` — all site content, types, and constants (single source of truth)
- `lib/utils.ts` — cn() helper
- `public/images/` — static assets

## Conventions
- Use shadcn/ui components wherever possible (button, badge, card, separator, sheet)
- Use Tailwind utility classes — no custom CSS files beyond globals.css
- Use Framer Motion for all animations
- All content comes from `lib/data.ts` — no hardcoded strings in components
- Mobile-first responsive design
- Follow Next.js App Router conventions (`"use client"` only where needed)
- Follow the frontend-design skill in `.claude/skills/` for design implementation best practices
- Do not output code diffs or large code blocks in text responses — briefly describe what changed

## Content
- All real content is sourced from `docs/content.md`
- No placeholder text — every string should be real
- Content flows: `docs/content.md` → `lib/data.ts` → components

## Docs
- `docs/content.md` — sourced portfolio content (name, bio, experience, links)
- `docs/PRD.md` — product requirements and design direction
- `docs/architecture.md` — technical architecture and component specs
- `docs/PLAN.md` — phased implementation plan
