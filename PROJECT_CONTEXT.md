# SinarIndahTeknik

Premium furniture and interior digital showroom for SinarIndahTeknik. The visual direction is editorial, architectural, warm, and restrained rather than marketplace-oriented.

## Status

- Live: https://furniture.solusisurabaya.com
- Initial implementation complete
- Homepage, collection routes, product detail routes, About, and Contact are implemented
- Product imagery currently uses remote Unsplash images for prototype purposes
- Contact details (phone, email, showroom address) still need to be replaced with client values

## Deployment

- GitHub: https://github.com/10969sosho/furniture.git (`main`)
- Server: SSH `alurelab` → clon repo at `/home/alurelab/repositories/furniture` (pull/main)
- Runtime: `next start` on `localhost:3001` via nohup (log: `~/logs/furniture.log`)
- Domain `~/furniture.solusisurabaya.com/.htaccess` proxies to `localhost:3001`
- Default cPanel `.htaccess` backed up at `/tmp/furniture-backup/`
- Update flow: push lokal → `cd ~/repositories/furniture && git pull origin main && npm ci && npm run build` → restart `next start`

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
