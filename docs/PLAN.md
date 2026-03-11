# Implementation Plan

> Reference: [PRD](./PRD.md) · [Architecture](./architecture.md) · [Content](./content.md)
> Design skill: `.agents/skills/frontend-design/SKILL.md`

---

## Phase 1: Foundation

**What gets built:**
- `app/globals.css` — Tailwind v4 directives, custom CSS variables for the full dark vibrant palette (background, surface, accent-coral, accent-violet, accent-teal, text tiers), smooth scroll, noise texture overlay, shadcn/ui variable overrides for dark theme
- `app/layout.tsx` — Root layout with font loading via `next/font/google` (pick a distinctive geometric sans-serif — avoid Inter/Roboto per frontend-design skill; use **DM Sans** or **Plus Jakarta Sans** for body, paired with a display font like **Sora** or **Space Grotesk** for headings), metadata export (title, description, OG), body class with dark bg + text color
- `app/page.tsx` — Minimal shell that renders placeholder text, confirms fonts and colors render correctly
- `public/images/` — Create directory for static assets
- `hooks/useReducedMotion.ts` — `prefers-reduced-motion` media query hook

**Depends on:** Nothing (first phase)

**Verify:**
- `npm run dev` starts without errors
- Page shows dark background (`#0a0a0f`) with light text
- Custom font loads (check network tab or visual inspection)
- CSS variables are accessible (inspect `:root` in devtools)
- `html` has `scroll-behavior: smooth`

---

## Phase 2: Content Data

**What gets built:**
- `lib/data.ts` — All TypeScript interfaces (`SiteConfig`, `HeroData`, `ExperienceItem`, `AboutData`, `InterestsData`, `ContactData`, `NavLink`) and all exported data constants populated with real content from `docs/content.md`. No placeholder text anywhere.

**Depends on:** Phase 1 (project runs)

**Verify:**
- File compiles without TypeScript errors
- Import any export in `app/page.tsx` and render it to confirm data is accessible
- Every string matches `docs/content.md` — spot-check name, tagline, all 3 work experiences, book list, email, LinkedIn URL

---

## Phase 3: Shared Components

**What gets built:**
- `components/ui/SectionWrapper.tsx` — Accepts `id`, `className`, `children`, `narrow?` props. Renders `<section>` with consistent vertical padding (py-20 md:py-28), centered max-width container (max-w-6xl, or max-w-3xl if narrow), and the scroll anchor `id`. No animation yet (added in Phase 8).
- `components/ui/Navbar.tsx` — Fixed top nav. Name/logo left, nav links right (Work, About, Contact), Resume CTA button (opens Google Drive link in new tab). Transparent bg initially, solid bg with backdrop-blur on scroll (scroll listener). Desktop links visible, hamburger icon on mobile.
- `components/ui/MobileMenu.tsx` — Uses shadcn `Sheet` (slides from right). Renders nav links + resume button. Clicking a link closes sheet.
- `hooks/useScrollSpy.ts` — IntersectionObserver-based hook. Returns the `id` of the currently visible section. Navbar highlights active link.
- `components/sections/Footer.tsx` — Minimal footer. Social links (LinkedIn, Email icons), copyright line. Server component.

**Depends on:** Phase 2 (data imports for nav links, social links, copyright)

**Verify:**
- Nav renders at top, is sticky, becomes opaque on scroll
- Nav links smooth-scroll to `#work`, `#about`, `#contact` (add empty sections with IDs in page.tsx temporarily)
- Mobile: hamburger opens Sheet, links work and close Sheet
- Active nav link highlights on scroll
- Resume button opens Google Drive link in new tab
- Footer renders at bottom with correct links and year

---

## Phase 4: Hero Section

**What gets built:**
- `components/sections/Hero.tsx` — Full viewport height (`min-h-screen`). Centered content: large heading ("Hey, I'm Anumeha Jain"), tagline paragraph, label badges (using shadcn `Badge`), two CTA buttons (using shadcn `Button` — "View My Work" scrolls to `#work`, "Get in Touch" scrolls to `#contact`). Static layout first, no animation yet.
- `components/ui/GradientOrb.tsx` — Radial gradient blur element. Absolutely positioned behind hero content. Soft coral/violet glow. CSS-only (radial-gradient + blur filter).

**Design notes (per frontend-design skill):**
- Hero heading should be large and confident (text-5xl md:text-7xl, font-bold)
- Generous negative space — let the heading breathe
- Gradient orb creates depth and atmosphere behind text
- Label badges use vibrant accent colors (coral, violet, teal)
- CTAs: primary button with coral accent, secondary with ghost/outline style

**Depends on:** Phase 3 (SectionWrapper, Navbar in page), Phase 2 (hero data)

**Verify:**
- Hero fills viewport on desktop and mobile
- Heading, tagline, badges, and buttons render with real content
- Gradient orb is visible behind text (soft glow effect)
- "View My Work" scrolls to work section
- "Get in Touch" scrolls to contact section
- Responsive: text scales down on mobile, still looks good

---

## Phase 5: Work Experience Section

**What gets built:**
- `components/sections/WorkExperience.tsx` — Section heading ("My Work Experience"), vertical timeline of 3 roles. Maps over `experience` array from data.
- `components/ui/TimelineCard.tsx` — Single work entry. Uses shadcn `Card` as container, `Badge` for duration. Shows company name, role title, duration badge, bullet points. Accent-colored left border. Structured layout with clear hierarchy.

**Design notes (per frontend-design skill):**
- Vertical timeline with a thin accent line connecting entries
- Accent dots/nodes on the timeline line at each entry
- Cards have surface bg (`#141420`), subtle border, generous internal padding
- Company name prominent, role as secondary, duration as badge
- Each bullet indented under the card
- Asymmetric layout: timeline line offset to the left, cards take remaining width

**Depends on:** Phase 3 (SectionWrapper), Phase 2 (experience data)

**Verify:**
- 3 work entries render with all real content (company, role, duration, all bullets)
- Timeline visual connector is visible between entries
- Cards have surface background, accent left border
- Duration shows as a badge
- Responsive: cards stack full-width on mobile, timeline line simplifies or hides

---

## Phase 6: About Me Section

**What gets built:**
- `components/sections/AboutMe.tsx` — Section heading ("Meet Your Friendly UX Researcher!"), two-column layout: bio text left, profile photo placeholder right. Bio rendered as paragraphs from data. Pull-quote highlight on key phrase ("knowing people and their problems"). Stacks to single column on mobile.

**Design notes (per frontend-design skill):**
- Text column gets ~60% width, photo ~40% on desktop
- Pull-quote styled distinctly: larger font, accent color, maybe italic or border-left
- Photo placeholder: rounded container with surface bg and subtle geometric accent behind it (a rotated square or gradient shape using CSS)
- Generous gap between columns
- The text should feel intimate and personal — slightly narrower line width for readability

**Depends on:** Phase 3 (SectionWrapper), Phase 2 (about data)

**Verify:**
- Heading, all bio paragraphs, and highlight phrase render with real content
- Two-column layout on desktop, single column on mobile
- Pull-quote is visually distinct from body text
- Photo placeholder area is visible with geometric accent
- Spacing feels balanced and readable

---

## Phase 7: Interests + Contact Sections

**What gets built:**
- `components/sections/Interests.tsx` — Two sub-sections: Dogs ("Moments That Wag My Soul" heading with placeholder for dog photos or abstract illustration) and Reading (heading, description, book list rendered as a styled grid or list of small cards). Personality-forward section.
- `components/sections/Contact.tsx` — Centered layout. Large heading ("Let's Work Together!") with gradient text (coral-to-violet). Subtext. Email as primary `Button` (mailto: link). LinkedIn and Resume as secondary link buttons. Subtle background treatment to distinguish from surrounding sections.

**Design notes (per frontend-design skill):**
- Interests: book list items as small pill-style tags or a wrapped flex grid — avoid a boring vertical list. Dogs sub-section can use an abstract geometric illustration or styled placeholder.
- Contact: heading is the star — large, gradient text, centered. Buttons below with clear hierarchy. Background could use a subtle radial gradient or geometric pattern to create atmosphere.
- Both sections should feel lighter and more inviting than the work section.

**Depends on:** Phase 3 (SectionWrapper), Phase 2 (interests + contact data)

**Verify:**
- Interests: dogs heading renders, book list shows all 11 titles in a styled layout
- Contact: gradient heading renders, email button triggers mailto:, LinkedIn opens in new tab, resume opens in new tab
- Both sections have distinct visual character from other sections
- Responsive: both stack and scale cleanly on mobile

---

## Phase 8: Animations

**What gets built:**
- Update `components/ui/SectionWrapper.tsx` — Add Framer Motion `whileInView` fade-up animation with `viewport={{ once: true, margin: "-100px" }}`. Respect `useReducedMotion`.
- Update `components/sections/Hero.tsx` — Add entrance animations: heading fades/slides up, tagline follows with delay, badges stagger in, buttons fade in last. Add `FloatingShapes` in background.
- `components/ui/FloatingShapes.tsx` — 4-6 geometric shapes (circles, rounded squares, triangles) with slow infinite drift animation. Random positions, sizes, colors from accent palette. Absolutely positioned, low z-index. Hidden when reduced motion is active.
- `components/ui/AnimatedText.tsx` — Per-word staggered reveal for headings. Splits text into `<span>` per word, staggers opacity+y with Framer Motion. Falls back to static text for reduced motion.
- Update `components/sections/WorkExperience.tsx` — Stagger timeline cards on scroll (parent `staggerChildren: 0.15`).
- Update `components/sections/AboutMe.tsx` — Text slides in from left, photo placeholder slides in from right.
- Update `components/sections/Interests.tsx` — Book list items stagger in.
- Update `components/sections/Contact.tsx` — Heading animates in, buttons follow.
- Update `components/ui/TimelineCard.tsx` — Add `whileHover` subtle lift + glow.
- Update `components/ui/GradientOrb.tsx` — Add slow pulse/drift animation.

**Design notes (per frontend-design skill):**
- Focus on one well-orchestrated page load sequence for hero — staggered reveals create delight
- Scroll-triggered section entrances should be subtle (fade-up, 0.6s, ease-out)
- Hover states on cards: subtle scale(1.02) + box-shadow glow
- FloatingShapes: very slow (20-40s loop), low opacity (0.1-0.3), large blur — atmospheric, not distracting
- All animations GPU-accelerated (transform + opacity only)

**Depends on:** Phases 4-7 (all sections built), Phase 1 (useReducedMotion hook)

**Verify:**
- Hero: heading, tagline, badges, buttons animate in sequence on page load
- Floating shapes drift slowly in hero background
- Gradient orb pulses subtly
- Each section fades up when scrolled into view
- Work experience cards stagger in
- About Me: text and photo animate from opposite sides
- Book list items stagger in
- Cards lift slightly on hover with glow
- Toggle `prefers-reduced-motion: reduce` in devtools — all animations are disabled, content is instantly visible
- No janky scroll performance (check with devtools performance panel)

---

## Phase 9: Responsive Polish

**What gets built:**
- Audit and fix every section at 3 breakpoints: mobile (<768px), tablet (768-1199px), desktop (>=1200px)
- Typography scaling: hero heading scales from text-4xl (mobile) to text-7xl (desktop)
- Padding adjustments: sections use py-16 on mobile, py-20 on tablet, py-28 on desktop
- Nav: confirm hamburger appears at correct breakpoint, links hidden on mobile
- Hero: ensure badges wrap gracefully, CTAs stack or stay inline based on space
- Work experience: timeline simplifies on mobile (line hides, cards go full-width)
- About Me: columns stack on mobile (text first, then photo)
- Interests: book list reflows, dogs section adapts
- Contact: buttons stack on mobile if needed
- Footer: ensure it doesn't overflow on small screens
- Touch targets: all interactive elements are at least 44x44px on mobile

**Depends on:** Phase 8 (everything built and animated)

**Verify:**
- Open devtools responsive mode, test at 375px, 768px, 1024px, 1440px
- No horizontal overflow at any breakpoint
- All text is readable, no truncation or overlap
- Touch targets are large enough on mobile
- Hamburger nav works correctly
- All animations still perform well on mobile (no jank)
- Overall layout feels intentional at every size — not just "shrunk desktop"

---

## Phase 10: Final Polish

**What gets built:**
- `app/layout.tsx` — Finalize metadata: title ("Anumeha Jain — UX Researcher"), description (from tagline), Open Graph tags (title, description, url, image), Twitter card
- `app/favicon.ico` — Replace default Next.js favicon (simple "A" or custom icon matching the dark theme)
- `public/images/og-image.png` — Create or add a social preview image (1200x630, dark themed, name + title + accent colors)
- Accessibility pass: verify color contrast ratios (4.5:1 body, 3:1 large text), add `aria-label` to icon-only buttons, check heading hierarchy (h1 → h2 → h3), add `alt` text to any images, verify keyboard navigation (tab through all interactive elements)
- Performance check: run `npm run build`, check bundle size, verify no unnecessary client-side JS
- Clean up: remove any unused Next.js boilerplate files (default SVGs in public/, placeholder content in page.tsx)

**Depends on:** Phase 9 (responsive is complete)

**Verify:**
- Share URL in Slack/Twitter/LinkedIn preview — OG image and metadata render correctly
- Favicon appears in browser tab
- Lighthouse audit: 90+ across Performance, Accessibility, Best Practices, SEO
- Keyboard-only navigation works end-to-end (tab, enter, escape for mobile menu)
- Screen reader announces content in logical order
- `npm run build` succeeds with no errors or warnings
- Final visual review: scroll through entire page, check every section looks polished and intentional
