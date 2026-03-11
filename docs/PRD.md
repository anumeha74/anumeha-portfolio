# PRD: Anumeha Jain — UX Researcher Portfolio

## 1. Project Overview

A personal portfolio website for **Anumeha Jain**, a UX Researcher. The site will showcase her work experience, research philosophy, personality, and interests — positioning her as an empathetic, people-first researcher that hiring managers and collaborators want to work with.

**Core promise to visitors:** *"She really understands people."*

---

## 2. Goals

| Goal | Metric |
|---|---|
| Establish professional credibility | Visitor reads at least 2 sections |
| Communicate empathy and human-centeredness | Visitor reaches the "About Me" or CTA section |
| Drive contact / collaboration | Clicks on email, LinkedIn, or resume links |
| Stand out from template portfolios | Memorable visual identity and micro-interactions |

---

## 3. Target Audience

- **Primary:** Hiring managers and recruiters looking for UX Researchers
- **Secondary:** Product designers, engineers, and collaborators evaluating a potential teammate
- **Tertiary:** Fellow UX professionals and the broader design community

---

## 4. Design Direction

### 4.1 Theme — Dark

- Deep, rich dark background (not pure `#000` — use something like `#0a0a0f` or `#0d0d12` for depth)
- Light text for primary content (`#f0f0f0` or similar off-white)
- Dark theme throughout; no light mode toggle required

### 4.2 Personality — Minimal and Clean

- Restrained layout; let content and whitespace do the work
- No visual clutter, no decorative excess
- Every element earns its place
- Contrast with vibrant color and playful animation keeps it from feeling cold

### 4.3 Typography — Modern Geometric Sans-Serif

- **Recommended font families:**
  - Primary: **Inter**, **Satoshi**, or **General Sans**
  - Alternative: **Plus Jakarta Sans** or **DM Sans**
- **Scale:**
  - Hero heading: 56–72px (desktop), 36–44px (mobile)
  - Section headings: 36–48px (desktop), 28–32px (mobile)
  - Sub-headings: 24–28px
  - Body text: 16–18px, line-height 1.6
  - Captions / labels: 13–14px, letter-spacing 0.05em, uppercase where appropriate
- **Weight range:** 400 (body), 500 (emphasis), 600–700 (headings)

### 4.4 Color — Vibrant Palette

A rich, saturated palette on the dark canvas. Colors should feel energetic but harmonious.

**Suggested palette direction:**

| Role | Color | Usage |
|---|---|---|
| Background | `#0a0a0f` | Page base |
| Surface | `#141420` | Cards, sections with slight elevation |
| Primary accent | Warm coral / orange (`#FF6B4A`) | CTAs, key highlights, hover states |
| Secondary accent | Electric violet (`#8B5CF6`) | Tags, badges, secondary highlights |
| Tertiary accent | Cyan / teal (`#06D6A0`) | Links, success states, visual variety |
| Text primary | `#F0F0F0` | Headings and body |
| Text secondary | `#9CA3AF` | Captions, meta info, muted text |
| Text muted | `#6B7280` | Placeholders, disabled states |

> Final palette to be refined during design — these are directional starting points.

### 4.5 Density — Balanced

- Comfortable section padding: 80–120px vertical (desktop), 48–64px (mobile)
- Content max-width: 1200px, with a narrower reading column (~720px) for text-heavy sections
- Card gaps: 24–32px
- Not overly airy, not packed — content feels intentional and breathable

### 4.6 Imagery — Abstract / Geometric

- Use geometric shapes, gradients, and patterns as visual accents
- Subtle grain/noise texture on dark backgrounds for depth
- Floating shapes or soft gradient orbs as section dividers or background elements
- No stock photography; personal photos used sparingly (About section only)
- Project thumbnails can use abstract compositions or styled mockups

### 4.7 Animation — Playful and Dynamic

- **Scroll-triggered entrances:** Sections and elements animate in on scroll (fade-up, slide-in, scale)
- **Staggered reveals:** Lists and card grids animate in sequentially with slight delays
- **Hover interactions:** Cards lift/glow on hover, buttons have tactile feedback
- **Micro-interactions:** Subtle shape morphing, floating geometric accents that drift slowly
- **Cursor effects (optional):** Custom cursor or trailing glow on desktop
- **Page transitions:** Smooth section scrolling or route transitions if multi-page
- **Performance rule:** All animations must respect `prefers-reduced-motion` and never block content visibility beyond 300ms

---

## 5. Site Structure

Single-page scrolling site with a fixed navigation bar.

### 5.1 Navigation

- Fixed top nav, transparent on hero, solid on scroll
- Logo / name on the left
- Section links on the right: Work, About, Contact
- Resume button (styled as CTA, opens Google Drive link)
- Mobile: hamburger menu with full-screen overlay

### 5.2 Sections (scroll order)

```
┌─────────────────────────────────────┐
│  1. HERO                            │
│     Name, tagline, labels, CTA      │
├─────────────────────────────────────┤
│  2. WORK EXPERIENCE                 │
│     Timeline or cards for 3 roles   │
├─────────────────────────────────────┤
│  3. ABOUT ME                        │
│     Bio, quote, personal photo      │
├─────────────────────────────────────┤
│  4. INTERESTS                       │
│     Dogs + reading list             │
├─────────────────────────────────────┤
│  5. CONTACT / CTA                   │
│     "Let's Work Together" + links   │
├─────────────────────────────────────┤
│  6. FOOTER                          │
│     Social links, copyright         │
└─────────────────────────────────────┘
```

---

## 6. Section Specifications

### 6.1 Hero

**Content:**
- Name: "Hey, I'm Anumeha Jain"
- Tagline: *"Rooted in curiosity, driven by clarity, a UX Researcher on an ever-curious quest!"*
- Labels (pill badges): `Insight Hunter` · `Former Engineer` · `Lifelong Learner`
- CTA buttons: "View My Work" (scrolls to Work) + "Get in Touch" (scrolls to Contact)

**Design notes:**
- Full viewport height
- Name as large heading with a subtle entrance animation (typewriter, fade, or split-text)
- Abstract geometric shapes floating in the background (slow drift animation)
- Gradient orb or glow behind the heading for visual pull
- Labels appear as small vibrant pills below the tagline

### 6.2 Work Experience

**Content (3 roles):**

| Role | Company | Duration |
|---|---|---|
| UX Researcher | UDot | 12 Months |
| Associate UX Researcher | ColReTech | 4 Months |
| UI/UX Design Intern | Fountane | 5 Months |

Each role includes 2–3 bullet points (see `docs/content.md` for full text).

**Design notes:**
- Vertical timeline layout OR expandable cards
- Each role: company name, title, duration as header; bullets as body
- Staggered scroll-in animation for each role
- Accent color bar or dot on the timeline connector
- Hover state on cards: subtle glow or border highlight
- Optional: company logo or icon beside each entry

### 6.3 About Me

**Content:**
- Section heading: "Meet Your Friendly UX Researcher!"
- Bio paragraph (full quote from `docs/content.md`)
- Personal photo (from Notion profile image)

**Design notes:**
- Two-column layout: text left, photo right (stacks on mobile)
- Bio text with a pull-quote or highlighted phrase: *"knowing people and their problems"*
- Soft geometric background accent behind the photo
- Animate the text and image in from opposite sides on scroll

### 6.4 Interests

**Content:**
- Dogs: "Moments That Wag My Soul" — visual section with dog photos or abstract dog illustration
- Reading: book list for 2025 (11 titles)

**Design notes:**
- Two-column or tabbed layout (Dogs | Reading)
- Reading list as a styled list or small card grid with book titles
- This section adds personality — lean into the playful animation here
- Floating paw print shapes or book icons as subtle accents
- Keep it lightweight; this is a personality moment, not a portfolio centerpiece

### 6.5 Contact / CTA

**Content:**
- Heading: "Let's Work Together!"
- Subtext: "To translate your vision into impactful outcomes"
- Email: anumehauxr@gmail.com
- LinkedIn link
- Resume link

**Design notes:**
- Centered layout, generous vertical padding
- Large heading with gradient text or accent color
- Email as a prominent clickable button
- LinkedIn and Resume as secondary links or icon buttons
- Background: subtle gradient or geometric pattern to distinguish from other sections

### 6.6 Footer

**Content:**
- Social links: LinkedIn, Email
- Copyright: "2025 Anumeha Jain"
- Optional: "Designed & built with care" tagline

**Design notes:**
- Minimal, dark, understated
- One line or compact two-line layout

---

## 7. Responsive Behavior

| Breakpoint | Target |
|---|---|
| `≥1200px` | Desktop — full layout |
| `768–1199px` | Tablet — stack 2-col to 1-col, reduce padding |
| `<768px` | Mobile — single column, hamburger nav, scaled typography |

- All sections stack vertically on mobile
- Navigation collapses to hamburger
- Hero text scales down but remains impactful
- Work experience cards become full-width
- Touch targets minimum 44x44px

---

## 8. Technical Recommendations

### 8.1 Stack

| Layer | Recommendation |
|---|---|
| Framework | **Next.js** (App Router) or **Astro** — fast, SEO-friendly |
| Styling | **Tailwind CSS** — rapid utility-first styling, easy dark theme |
| Animation | **Framer Motion** (React) or **GSAP** — scroll-triggered + micro-interactions |
| Deployment | **Vercel** — zero-config for Next.js, fast global CDN |
| Font loading | **Google Fonts** or **Fontsource** — self-hosted for performance |

### 8.2 Performance Targets

- Lighthouse score: 90+ across all categories
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Total bundle size: < 200KB (gzipped, excluding fonts/images)
- All images lazy-loaded and served in WebP/AVIF

### 8.3 SEO & Meta

- Page title: "Anumeha Jain — UX Researcher"
- Meta description drawn from tagline
- Open Graph image: custom social preview (dark themed with name + title)
- Semantic HTML throughout (proper heading hierarchy, landmarks)

### 8.4 Accessibility

- WCAG 2.1 AA compliance minimum
- Color contrast ratios: 4.5:1 for body text, 3:1 for large text
- All animations respect `prefers-reduced-motion: reduce`
- Keyboard navigable with visible focus states
- Screen reader friendly: proper alt text, ARIA labels where needed

---

## 9. Content Source

All text content is maintained in [`docs/content.md`](./content.md). Any updates to copy should be reflected there first, then propagated to the site.

---

## 10. Summary

A dark, minimal, vibrant portfolio that uses playful animation and abstract visuals to create a memorable experience — while always centering Anumeha's core identity: someone who deeply understands people. The site should feel polished but warm, modern but human.

> *The best portfolio for a UX Researcher isn't just well-designed — it makes you feel understood.*
