# Coding Standards

- Keep page content in server components unless browser state or effects are required.
- Keep catalog data in `lib/products.ts`; do not duplicate product metadata in route components.
- Use `next/image` for all content imagery and provide meaningful alt text.
- Prefer CSS variables and existing layout tokens in `app/globals.css` over one-off inline styling.
- Keep animations subtle, non-blocking, and disabled for reduced-motion users.
- Use semantic headings, links, labels, and form controls before adding ARIA attributes.
