# Architecture Document: Anumeha Jain Portfolio

> Reference: [PRD](./PRD.md) · [Content](./content.md)

---

## 1. Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 15 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4 |
| Component library | shadcn/ui | latest |
| Animation | Framer Motion | 11.x |
| Package manager | npm | — |
| Deployment | Vercel | — |

**Scope:** Frontend only. No backend, no database, no API routes, no authentication.

---

## 2. Project Structure

```
anumeha-portfolio/
├── app/
│   ├── layout.tsx            # Root layout: font loading, metadata, body
│   ├── page.tsx              # Single page: composes all sections
│   ├── globals.css           # Tailwind directives, CSS custom properties
│   └── favicon.ico
│
├── components/
│   ├── sections/             # Page-level section components
│   │   ├── Hero.tsx
│   │   ├── WorkExperience.tsx
│   │   ├── AboutMe.tsx
│   │   ├── Interests.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   │
│   └── ui/                   # Reusable UI components
│       ├── Navbar.tsx
│       ├── MobileMenu.tsx
│       ├── SectionWrapper.tsx
│       ├── TimelineCard.tsx
│       ├── FloatingShapes.tsx
│       ├── GradientOrb.tsx
│       ├── AnimatedText.tsx
│       ├── button.tsx        # shadcn/ui
│       ├── badge.tsx         # shadcn/ui
│       ├── card.tsx          # shadcn/ui
│       ├── separator.tsx     # shadcn/ui
│       └── sheet.tsx         # shadcn/ui
│
├── hooks/
│   ├── useScrollSpy.ts       # Tracks active section for nav highlighting
│   └── useReducedMotion.ts   # Respects prefers-reduced-motion
│
├── lib/
│   ├── data.ts               # All site content and types
│   └── utils.ts              # cn() helper (shadcn default)
│
├── public/
│   ├── images/               # Static images (profile photo, OG image)
│   └── fonts/                # Self-hosted font files (if not using Google Fonts)
│
├── docs/                     # Project documentation (not deployed)
│   ├── PRD.md
│   ├── architecture.md
│   └── content.md
│
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── components.json           # shadcn/ui config
```

---

## 3. Architecture Decisions

### 3.1 Page Structure — Single Page with Anchor Navigation

- All sections render in `app/page.tsx` as a single scrollable page
- Navigation uses anchor links (`#hero`, `#work`, `#about`, `#interests`, `#contact`)
- Smooth scroll via CSS `scroll-behavior: smooth` on `<html>`
- `useScrollSpy` hook tracks which section is in viewport for active nav state

### 3.2 Content Storage — Single Data File

- All content lives in `lib/data.ts`
- Exported as typed constants: `hero`, `experience`, `about`, `interests`, `contact`, `siteConfig`
- TypeScript interfaces defined in the same file
- Single source of truth — easy to update without touching components

### 3.3 Layout — Vertically Stacked Sections

- Each section is full-width with its own background treatment
- Content is centered within a max-width container (`max-w-7xl` / 1280px)
- Text-heavy sections use a narrower column (`max-w-3xl` / 768px)
- `SectionWrapper` component provides consistent padding, max-width, and scroll-trigger animation

### 3.4 Rendering Strategy

- All pages are statically generated at build time (`output: 'export'` or default SSG)
- No client-side data fetching — all content is compiled into the bundle
- Components that use Framer Motion or browser APIs are marked `"use client"`
- `app/layout.tsx` and `app/page.tsx` remain Server Components where possible

### 3.5 No Backend

- No API routes (`app/api/` directory is not created)
- No database, no CMS, no authentication
- Contact is handled via `mailto:` link, not a form submission
- All content is hardcoded in `lib/data.ts`

---

## 4. Component Specifications

### 4.1 Section Components (`components/sections/`)

Each section component receives its data via import from `lib/data.ts` and is wrapped in `SectionWrapper` for consistent layout and animation.

#### Hero.tsx
```
Props: none (imports from data.ts)
Renders: name heading, tagline, label badges, 2 CTA buttons
Features:
  - Full viewport height (h-screen)
  - AnimatedText for the heading (split-text or typewriter effect)
  - FloatingShapes in background
  - GradientOrb behind heading
  - Badge components for labels
  - Button components for CTAs
Directive: "use client" (animations)
```

#### WorkExperience.tsx
```
Props: none (imports from data.ts)
Renders: section heading, vertical timeline of 3 roles
Features:
  - Each role rendered as TimelineCard
  - Staggered scroll-in animation (Framer Motion staggerChildren)
  - Vertical line connector with accent-colored dots
  - Cards show: company, title, duration, bullet points
Directive: "use client" (animations)
```

#### AboutMe.tsx
```
Props: none (imports from data.ts)
Renders: heading, bio text, profile photo
Features:
  - 2-column layout (text left, photo right)
  - Stacks to single column on mobile
  - Pull-quote highlight on key phrase
  - Slide-in animation from opposite sides
  - Geometric accent behind photo
Directive: "use client" (animations)
```

#### Interests.tsx
```
Props: none (imports from data.ts)
Renders: dogs sub-section, reading list sub-section
Features:
  - 2-column or stacked sub-sections
  - Book list as styled items
  - Playful animation (staggered list reveal)
  - Personality-forward section — lighter tone
Directive: "use client" (animations)
```

#### Contact.tsx
```
Props: none (imports from data.ts)
Renders: heading, subtext, email button, social links
Features:
  - Centered layout with generous padding
  - Gradient or accent-colored heading
  - Email as primary Button (mailto: link)
  - LinkedIn + Resume as secondary buttons/links
  - Subtle background pattern or gradient
Directive: "use client" (animations)
```

#### Footer.tsx
```
Props: none (imports from data.ts)
Renders: social icons, copyright line
Features:
  - Minimal single/two-line layout
  - No animation needed
Directive: Server Component (no client interactivity)
```

### 4.2 Shared UI Components (`components/ui/`)

#### Navbar.tsx
```
Renders: logo/name (left), nav links (right), resume CTA button
Behavior:
  - Fixed position (sticky top-0)
  - Transparent background on hero, solid (#0a0a0f/80 + backdrop-blur) on scroll
  - Active link highlighted via useScrollSpy
  - Hides/shows MobileMenu on small screens
Directive: "use client" (scroll listener, mobile toggle)
```

#### MobileMenu.tsx
```
Renders: full-screen overlay with nav links
Uses: shadcn Sheet component (slides from right)
Behavior:
  - Triggered by hamburger button in Navbar
  - Clicking a link closes the menu and scrolls to section
Directive: "use client"
```

#### SectionWrapper.tsx
```
Props:
  - id: string (anchor target)
  - className?: string
  - children: ReactNode
  - narrow?: boolean (use max-w-3xl instead of max-w-7xl)
Renders: <section> with consistent padding and max-width container
Features:
  - Framer Motion "whileInView" fade-up animation
  - Respects useReducedMotion
  - Provides the scroll anchor via id
Directive: "use client" (Framer Motion)
```

#### TimelineCard.tsx
```
Props:
  - company: string
  - role: string
  - duration: string
  - bullets: string[]
  - accentColor?: string
Renders: a single work experience entry within the timeline
Uses: shadcn Card for container, Badge for duration
Features:
  - Accent-colored left border or dot
  - Hover glow effect
Directive: "use client" (hover animation)
```

#### FloatingShapes.tsx
```
Props:
  - count?: number (number of shapes)
  - className?: string
Renders: SVG or div-based geometric shapes floating in background
Features:
  - Slow, looping drift animation (Framer Motion)
  - Randomized positions, sizes, and colors from vibrant palette
  - Absolutely positioned, z-index behind content
  - Hidden when prefers-reduced-motion is active
Directive: "use client"
```

#### GradientOrb.tsx
```
Props:
  - color?: string (accent color)
  - size?: string
  - className?: string
Renders: radial gradient blur element
Features:
  - Soft, glowing background element
  - CSS: radial-gradient + blur filter
  - Subtle pulse or drift animation
Directive: "use client" (optional animation)
```

#### AnimatedText.tsx
```
Props:
  - text: string
  - as?: "h1" | "h2" | "h3" | "p"
  - animation?: "fade" | "typewriter" | "split"
  - className?: string
Renders: text with character or word-level animation
Features:
  - Split text into spans for per-character/word animation
  - Framer Motion staggered reveal
  - Falls back to static text when reduced motion is preferred
Directive: "use client"
```

### 4.3 shadcn/ui Components

Install via: `npx shadcn@latest add <component>`

| Component | Used In | Purpose |
|---|---|---|
| `button` | Hero, Contact, Navbar | CTAs, resume link, email button |
| `badge` | Hero, TimelineCard | Skill pills ("Insight Hunter"), duration labels |
| `card` | TimelineCard, Interests | Work experience entries, book items |
| `separator` | Between sections | Visual dividers |
| `sheet` | MobileMenu | Slide-out mobile navigation overlay |

---

## 5. Data Layer

### 5.1 lib/data.ts

```typescript
// ─── Types ───────────────────────────────────────

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
}

export interface HeroData {
  greeting: string;
  name: string;
  tagline: string;
  labels: string[];
  cta: {
    primary: { text: string; href: string };
    secondary: { text: string; href: string };
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  bullets: string[];
}

export interface AboutData {
  heading: string;
  bio: string[];          // Array of paragraphs
  highlightPhrase: string;
  image: string;          // Path to profile photo
}

export interface InterestsData {
  books: {
    heading: string;
    description: string;
    list: string[];
  };
  dogs: {
    heading: string;
    image?: string;
  };
}

export interface ContactData {
  heading: string;
  subtext: string;
  email: string;
  links: {
    label: string;
    href: string;
    icon?: string;
  }[];
}

export interface NavLink {
  label: string;
  href: string;
}

// ─── Data ────────────────────────────────────────

export const siteConfig: SiteConfig = { ... };
export const navLinks: NavLink[] = [ ... ];
export const hero: HeroData = { ... };
export const experience: ExperienceItem[] = [ ... ];
export const about: AboutData = { ... };
export const interests: InterestsData = { ... };
export const contact: ContactData = { ... };
```

---

## 6. Styling Architecture

### 6.1 Tailwind CSS v4 Configuration

```
// tailwind.config.ts — extend with custom design tokens

colors:
  background:  #0a0a0f
  surface:     #141420
  accent:
    coral:     #FF6B4A
    violet:    #8B5CF6
    teal:      #06D6A0
  text:
    primary:   #F0F0F0
    secondary: #9CA3AF
    muted:     #6B7280

fontFamily:
  sans: ["Inter", "system-ui", "sans-serif"]

screens:
  sm: 640px
  md: 768px
  lg: 1024px
  xl: 1280px
```

### 6.2 globals.css

```css
@import "tailwindcss";

/* Custom properties for easy theming */
:root {
  --background: #0a0a0f;
  --surface: #141420;
  --accent-coral: #FF6B4A;
  --accent-violet: #8B5CF6;
  --accent-teal: #06D6A0;
}

html {
  scroll-behavior: smooth;
}

/* Noise texture overlay (optional) */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image: url("/images/noise.svg");
  opacity: 0.03;
  pointer-events: none;
  z-index: 50;
}
```

### 6.3 shadcn/ui Theming

Configure `components.json` for dark theme defaults:
- `style`: "new-york"
- `tailwind.cssVariables`: true
- Override shadcn CSS variables in `globals.css` to match the dark vibrant palette

---

## 7. Animation Architecture

### 7.1 Framer Motion Strategy

All animation logic follows a layered approach:

| Layer | Component | Animation Type |
|---|---|---|
| Background | FloatingShapes, GradientOrb | Infinite loop (drift, pulse) |
| Section entrance | SectionWrapper | `whileInView` fade-up with `viewport={{ once: true }}` |
| Staggered children | WorkExperience, Interests | `staggerChildren: 0.1` on parent variants |
| Text reveal | AnimatedText | Per-word/character stagger |
| Hover | TimelineCard, Button | `whileHover` scale/glow |
| Nav | Navbar | Background opacity transition on scroll |

### 7.2 Shared Animation Variants

Define reusable motion variants in a `lib/animations.ts` file (optional, or inline):

```typescript
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
```

### 7.3 Accessibility

```typescript
// hooks/useReducedMotion.ts
// Wraps window.matchMedia("(prefers-reduced-motion: reduce)")
// Returns boolean — components disable or simplify animations when true
```

When reduced motion is active:
- FloatingShapes: hidden
- SectionWrapper: instant appear (no fade/slide)
- AnimatedText: renders as static text
- Hover effects: remain (they are user-initiated)

---

## 8. Routing & Navigation

### 8.1 Single Page Flow

```
app/page.tsx renders:
  <Navbar />
  <main>
    <Hero />              ← id="hero"
    <WorkExperience />    ← id="work"
    <AboutMe />           ← id="about"
    <Interests />         ← id="interests"
    <Contact />           ← id="contact"
  </main>
  <Footer />
```

### 8.2 Navigation Behavior

| Action | Behavior |
|---|---|
| Click nav link | Smooth scroll to `#section-id` |
| Scroll past section | Nav link highlights via `useScrollSpy` |
| Click "Resume" button | Opens Google Drive link in new tab |
| Mobile hamburger | Opens Sheet overlay with same links |
| Click mobile link | Closes sheet + scrolls to section |

### 8.3 useScrollSpy Hook

```typescript
// hooks/useScrollSpy.ts
// Uses IntersectionObserver on each section
// Returns the id of the currently visible section
// Navbar consumes this to style the active link
```

---

## 9. Performance Strategy

| Technique | Implementation |
|---|---|
| Static export | `next.config.ts` → `output: "export"` (pure static site) |
| Image optimization | `next/image` with WebP/AVIF, lazy loading |
| Font loading | `next/font/google` or `next/font/local` for Inter (subset, swap) |
| Bundle splitting | Next.js automatic code splitting per component |
| Animation perf | Framer Motion `layout` prop avoided where not needed; GPU-accelerated transforms only (`opacity`, `transform`) |
| CSS | Tailwind v4 purges unused styles at build time |

### 9.1 Lighthouse Targets

- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

---

## 10. SEO & Metadata

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: "Anumeha Jain — UX Researcher",
  description: "Rooted in curiosity, driven by clarity...",
  openGraph: {
    title: "Anumeha Jain — UX Researcher",
    description: "...",
    url: "https://anumeha.dev",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};
```

---

## 11. Build & Development

### 11.1 Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

### 11.2 Setup Steps

```bash
# 1. Create Next.js project
npx create-next-app@latest anumeha-portfolio --typescript --tailwind --app --src=no

# 2. Install dependencies
npm install framer-motion

# 3. Initialize shadcn/ui
npx shadcn@latest init

# 4. Add shadcn components
npx shadcn@latest add button badge card separator sheet

# 5. Create project structure
mkdir -p components/sections components/ui hooks lib public/images
```

### 11.3 Deployment

- **Platform:** Vercel
- **Build command:** `next build`
- **Output:** Static export or SSG (both work on Vercel)
- **Domain:** Custom domain via Vercel DNS settings

---

## 12. File Dependency Graph

```
app/layout.tsx
  └── imports: globals.css, next/font, metadata from lib/data.ts

app/page.tsx
  ├── components/ui/Navbar.tsx
  │   ├── hooks/useScrollSpy.ts
  │   ├── components/ui/MobileMenu.tsx (sheet)
  │   └── lib/data.ts (navLinks)
  │
  ├── components/sections/Hero.tsx
  │   ├── components/ui/AnimatedText.tsx
  │   ├── components/ui/FloatingShapes.tsx
  │   ├── components/ui/GradientOrb.tsx
  │   ├── components/ui/button.tsx (shadcn)
  │   ├── components/ui/badge.tsx (shadcn)
  │   └── lib/data.ts (hero)
  │
  ├── components/sections/WorkExperience.tsx
  │   ├── components/ui/SectionWrapper.tsx
  │   ├── components/ui/TimelineCard.tsx
  │   │   ├── components/ui/card.tsx (shadcn)
  │   │   └── components/ui/badge.tsx (shadcn)
  │   └── lib/data.ts (experience)
  │
  ├── components/sections/AboutMe.tsx
  │   ├── components/ui/SectionWrapper.tsx
  │   └── lib/data.ts (about)
  │
  ├── components/sections/Interests.tsx
  │   ├── components/ui/SectionWrapper.tsx
  │   ├── components/ui/card.tsx (shadcn)
  │   └── lib/data.ts (interests)
  │
  ├── components/sections/Contact.tsx
  │   ├── components/ui/SectionWrapper.tsx
  │   ├── components/ui/button.tsx (shadcn)
  │   └── lib/data.ts (contact)
  │
  └── components/sections/Footer.tsx
      └── lib/data.ts (siteConfig, contact)
```

---

## 13. Summary

| Decision | Choice |
|---|---|
| Page structure | Single page, anchor navigation |
| Content storage | Single `lib/data.ts` file |
| Layout | Vertically stacked full-width sections |
| Rendering | Static generation (SSG) |
| Client components | Section components + animation wrappers |
| Server components | Layout, Footer, page shell |
| Animation | Framer Motion with reduced-motion fallbacks |
| Styling | Tailwind v4 + shadcn/ui dark theme |

This architecture is intentionally simple. A portfolio site should be fast to build, easy to update, and delightful to visit. No over-engineering — just clean code that ships a beautiful experience.
