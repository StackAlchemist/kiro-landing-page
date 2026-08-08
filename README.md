# Kiro Landing Page

Official landing page for **Kiro** — an intelligent CLI scaffolding tool for backend developers.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/
  layout.tsx        Root layout, fonts, metadata
  page.tsx           Assembles all sections
  globals.css        Tailwind base + design tokens
components/
  Navbar.tsx
  Footer.tsx
  ui/
    Terminal.tsx      Animated hero terminal
    FeatureCard.tsx
    SectionTitle.tsx
  sections/
    Hero.tsx
    TrustedBy.tsx
    Features.tsx
    HowItWorks.tsx
    TechGrid.tsx
    ExampleProject.tsx
    Philosophy.tsx
    OpenSource.tsx
    CTA.tsx
lib/
  utils.ts            cn() class merge helper
```

## Design notes

- Dark theme, background `#08090C`, accents electric blue `#3B82F6` and purple `#8B5CF6`.
- Display/body face: Inter. Terminal and code surfaces use JetBrains Mono, tying the type system to the product's CLI identity.
- Hero terminal re-types the `kiro create` sequence on a loop as the page's signature moment.
- Respects `prefers-reduced-motion`.

Built by Jimoh Olamide Prince.
