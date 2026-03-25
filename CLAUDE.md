# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build (runs TypeScript check)
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
```

Required for Street View Static API and Maps Static API. Without it the app shows coordinate text only.

## Architecture

**Next.js 16 App Router** — fully static (SSG via `generateStaticParams`), deployable on Vercel with zero config.

```
src/
  app/
    page.tsx                      # Homepage: hero, stats, feature cards, property grids
    properties/page.tsx           # Listing page — client component with search/filter
    properties/[id]/page.tsx      # Server component: layout, detail table, sidebar
    properties/[id]/PropertyDetailClient.tsx  # Client: Street View toggle + rental CTA
    about/page.tsx                # About/contact page
  components/
    Navbar.tsx          # Sticky navbar with scroll-based bg transparency
    Footer.tsx          # Footer
    PropertyCard.tsx    # Card used in listing and homepage grids
    RentalModal.tsx     # Rental request form modal with validation
    StaticMapImage.tsx  # Client wrapper for static map img (needs onError)
  data/
    properties.ts       # All property records + TypeScript types + helper utils
```

## Key Design Decisions

- **Yellow/white theme**: primary `#F5C518` gold, dark navy hero `#1a1a2e`. Utility classes `btn-gold`, `hero-gradient`, `gradient-text` are defined in `globals.css` (not Tailwind config).
- **Street View**: Google Street View Static API. Property detail shows static image first, clicking loads an iframe. Gracefully degrades with no API key.
- **Data layer**: all property data is a static TypeScript array in `src/data/properties.ts` — no database or API routes needed.
- **Client/Server split**: listing page is `"use client"` for instant filter UX; detail page is a Server Component for SEO, with client islands for interactivity.
- **Rental form**: simulated submission (fake delay, no backend). To connect a real backend, add a POST handler in `RentalModal.tsx`.

## Deployment (Vercel)

Push to GitHub, import into Vercel, set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in project environment variables. No other config needed.
