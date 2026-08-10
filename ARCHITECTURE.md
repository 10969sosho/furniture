# Architecture

## Application Structure

```text
app/
├── page.tsx
├── about/page.tsx
├── contact/page.tsx
├── collections/[slug]/page.tsx
├── products/[slug]/page.tsx
├── globals.css
├── layout.tsx
├── robots.ts
└── sitemap.ts
components/
├── home/HomePage.tsx
├── layout/Header.tsx
├── layout/Footer.tsx
└── ui/
    ├── Icons.tsx
    ├── Reveal.tsx
    └── SectionHeading.tsx
lib/
└── products.ts
```

## Patterns

- Server components render page content and generate static product/collection routes.
- `lib/products.ts` is the single mock catalog source for homepage, collection pages, sitemap, and related products.
- `Header` is a client component because it owns scroll state, the mobile navigation panel, and route-aware color variants (`over-dark` on the homepage and collection heroes, solid ivory elsewhere).
- `Reveal` is a small client enhancement around GSAP ScrollTrigger. CSS remains usable when JavaScript is unavailable, and `prefers-reduced-motion` disables the animation.
- Design tokens are CSS variables in `app/globals.css`; layout uses a shared `.shell` and fluid `clamp()` typography.

## Image Policy

Prototype images are remote Unsplash assets allowlisted in `next.config.mjs`. Before production, move licensed assets into `public/images/` and update the catalog URLs.

## Related

- [[CVSS]]
- [[Next.js]]
- [[PROJECT_CONTEXT]]
