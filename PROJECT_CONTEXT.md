# SinarIndahTeknik

Premium furniture and interior digital showroom for SinarIndahTeknik. The visual direction is editorial, architectural, warm, and restrained rather than marketplace-oriented.

## Status

- Initial implementation complete
- Homepage, collection routes, product detail routes, About, and Contact are implemented
- Product imagery currently uses remote Unsplash images for prototype purposes
- Production domain and contact details still need to be replaced with client values

## Stack

- Next.js 15 App Router
- React 19 + TypeScript
- Tailwind CSS 4 PostCSS integration
- GSAP + ScrollTrigger for progressive section reveals
- `next/image` for responsive image rendering

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Important Routes

- `/` — editorial showroom homepage
- `/collections/[slug]` — category collection grid
- `/products/[slug]` — product gallery and inquiry details
- `/about` — brand philosophy
- `/contact` — showroom contact form

## Related

- [[CVSS]]
- [[Next.js]]
- [[Furniture]]
