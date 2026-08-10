# PROJECT: SINARINDAHTEKNIK — PREMIUM FURNITURE WEBSITE

Build a premium furniture / interior products website for the brand:

BRAND NAME:
SinarIndahTeknik

TECH STACK:
- Next.js latest stable
- React
- TypeScript
- Tailwind CSS
- GSAP for animation
- Use CSS variables for design tokens
- Responsive desktop/tablet/mobile
- Component-based architecture
- SEO-friendly
- Optimized images using next/image
- Do NOT use Vue
- Keep the code clean and production-ready

IMPORTANT:
The visual direction is inspired by premium editorial furniture brands such as
https://www.arteriorshome.com/

DO NOT clone the website literally.
Do not copy:
- Arteriors logo
- Arteriors brand identity
- Exact text
- Exact product names
- Exact product descriptions
- Copyrighted graphic assets
- Their proprietary UI code

Instead, recreate the same LEVEL OF QUALITY:
luxury, editorial, minimal, sophisticated, spacious, premium furniture showroom.

==================================================
1. BRAND POSITIONING
==================================================

Brand:
SINARINDAHTEKNIK

Position the brand as:
"Premium furniture and interior pieces for refined spaces."

The website should feel like:
- High-end furniture showroom
- Interior design magazine
- Premium architectural brand
- Modern Indonesian luxury
- Sophisticated but not overly flashy

Avoid:
- Cheap ecommerce appearance
- Excessive rounded cards
- Bright colors
- Excessive gradients
- Generic Bootstrap look
- Excessive shadows
- Large colorful buttons
- Crowded layouts
- Typical marketplace UI

The user should immediately feel:

"Ini brand furniture premium."

==================================================
2. VISUAL DIRECTION
==================================================

Design philosophy:

MINIMAL
EDITORIAL
ARCHITECTURAL
LUXURY
WARM
TIMELESS

Use large photography and generous whitespace.

The design should prioritize:
1. Photography
2. Typography
3. Product presentation
4. Whitespace
5. Subtle animation

The interface should feel expensive because of restraint.

==================================================
3. COLOR SYSTEM
==================================================

Primary background:

--background: #F5F3EE
Warm ivory / limestone.

Secondary background:

--background-secondary: #E9E5DD

Primary text:

--text-primary: #1D1C19

Secondary text:

--text-secondary: #6E6A62

Dark section:

--dark: #1C1B18

Dark text:

#F5F3EE

Border:

#D8D3C9

Accent:

#8A806D

Optional subtle metallic accent:

#A39270

DO NOT overuse gold.

Maximum usage of accent/metallic colors:
5% of interface.

The website should predominantly be:
ivory + charcoal + warm beige + natural wood tones.

==================================================
4. TYPOGRAPHY
==================================================

Use a sophisticated serif + clean sans-serif combination.

Recommended:

Display / Headlines:
"DM Serif Display"
or
"Playfair Display"

Body / Navigation:
"Inter"
or
"Manrope"

Preferred combination:

HEADINGS:
DM Serif Display

BODY:
Inter

Navigation:
Inter

Product names:
Inter

Large editorial statements:
DM Serif Display

Typography should be elegant but readable.

Do NOT use:
- overly decorative fonts
- futuristic fonts
- handwritten fonts
- heavy geometric display fonts

==================================================
5. TYPOGRAPHY SCALE
==================================================

Desktop:

Hero heading:
clamp(48px, 6vw, 96px)

Section heading:
clamp(36px, 4vw, 64px)

Large editorial heading:
clamp(44px, 5vw, 80px)

Product name:
16px - 18px

Body:
14px - 17px

Navigation:
12px - 14px

Small metadata:
11px - 12px

Use generous line-height.

Headlines should have:
line-height: 0.95 - 1.1

Body:
line-height: 1.5 - 1.7

==================================================
6. HEADER
==================================================

Create a premium minimalist header.

Desktop:

TOP UTILITY BAR
Very small height.

Example:
"Discover our latest collection"

MAIN NAVIGATION:

Left:
Collections
Furniture
Lighting
Decor
Outdoor

Center:
SINARINDAHTEKNIK

Right:
Search
Account
Cart

The logo should be text-based initially:

SINAR
INDAH
TEKNIK

or:

SINARINDAHTEKNIK

Use elegant typography.

Header should initially be transparent over hero.

When scrolling:
- header becomes solid ivory
- subtle border bottom
- smooth GSAP transition
- logo changes color if necessary

Sticky header.

Mobile:
- hamburger
- centered logo
- search/cart icons

==================================================
7. HERO SECTION
==================================================

Hero should be the strongest visual element.

Full viewport:

height:
90vh - 100vh

Use a large furniture / interior image.

Image should look:
- architectural
- editorial
- warm
- natural
- high-end

Overlay text:

"SINARINDAHTEKNIK"

Small label:

"THE NEW COLLECTION"

Headline:

"Furniture Made
for Refined Spaces."

CTA:

"EXPLORE COLLECTION"

Secondary CTA:

"DISCOVER OUR STORY"

Layout:
Text positioned toward bottom-left.

Do not center everything.

Image should dominate.

Use subtle dark overlay only if required for readability.

GSAP:
- image scale from 1.08 → 1
- text fade + translateY
- slight stagger
- duration 1.2s
- ease power3.out

==================================================
8. CATEGORY SECTION
==================================================

Section title:

"Explore the Collection"

Subtitle:

"Thoughtfully designed pieces for modern interiors."

Create 5 categories:

Furniture
Lighting
Decor
Outdoor
Accessories

Use large image tiles.

Desktop:
5-column grid OR
2 large + 3 smaller editorial layout.

Preferred:

[ Large Furniture ] [ Lighting ]
[ Large Furniture ] [ Decor ] [ Outdoor ]

Each image should have:

category name
small "EXPLORE →"

No card shadow.

No excessive border radius.

Border radius:
0px - 2px.

Images should have subtle zoom on hover.

GSAP / CSS:
image scale 1 → 1.04
overlay opacity changes subtly.

==================================================
9. FEATURED COLLECTION
==================================================

Title:

"Selected Pieces"

Create horizontal product collection.

Desktop:
4 products visible.

Each product:

IMAGE
NEW / FEATURED label
Product Name
Short material
Price / inquiry

Example fictional products:

Aurelia Lounge Chair
Natural Oak + Linen

Luma Pendant
Brushed Brass + Glass

Mara Console
Solid Teak

Arden Dining Chair
Bouclé + Oak

IMPORTANT:
These are fictional brand-specific products.
Do NOT use Arteriors product names.

Use realistic furniture photography.

Product cards should feel like a luxury catalog.

==================================================
10. PRODUCT IMAGE SOURCING
==================================================

For prototype purposes:

Use high-quality furniture images from legally usable sources.

Preferred:
- Unsplash
- Pexels
- Pixabay
- Wikimedia Commons
- other sources with suitable usage rights

The developer may download images into:

/public/images/

Do NOT hotlink dozens of external images in production.

Use:

next/image

Optimize:
- WebP / AVIF
- lazy loading
- responsive sizes
- appropriate image dimensions

Create folders:

/public/images/
    hero/
    furniture/
    lighting/
    decor/
    outdoor/
    editorial/

If suitable images cannot be found:
use high-quality remote placeholders temporarily.

Do not spend excessive time searching for perfect assets.
Prioritize completing the UI.

==================================================
11. EDITORIAL BRAND STORY
==================================================

Create a large editorial section.

Layout:

LEFT:
Large image

RIGHT:
Small label:

"OUR PHILOSOPHY"

Headline:

"Designed with Intention."

Paragraph:

"SinarIndahTeknik brings together timeless forms,
natural materials, and thoughtful craftsmanship to create
pieces that belong naturally in contemporary spaces."

CTA:

"OUR STORY →"

The section should feel like a luxury magazine.

Use asymmetrical spacing.

Do not make everything symmetrical.

==================================================
12. MATERIAL / CRAFTSMANSHIP SECTION
==================================================

Create a dark section.

Background:
#1C1B18

Text:
#F5F3EE

Title:

"Material Matters."

Show 3 categories:

NATURAL WOOD
"Warm textures and enduring character."

METAL
"Refined finishes with architectural presence."

TEXTILE
"Softness designed for everyday living."

Use large close-up material photography.

This section should feel premium and tactile.

==================================================
13. FULL-WIDTH EDITORIAL IMAGE
==================================================

Add another full-width image section.

Height:
70vh

Overlay:

"Spaces Tell Stories."

Small CTA:

"VIEW INSPIRATION →"

Use slow parallax effect.

GSAP:
image movement:
yPercent: -5 → 5

Keep animation subtle.

==================================================
14. COLLECTION / ROOM SECTION
==================================================

Title:

"Designed for Every Space"

Create room categories:

Living Room
Dining Room
Bedroom
Office
Outdoor

Use large editorial imagery.

Each category should feel like an interior magazine spread.

==================================================
15. BRAND VALUES
==================================================

Create 4 simple columns:

01
CRAFTSMANSHIP

02
TIMELESS DESIGN

03
NATURAL MATERIALS

04
THOUGHTFUL DETAILS

Use huge numbers.

Minimal typography.

Lots of whitespace.

==================================================
16. SHOWROOM / CONTACT SECTION
==================================================

Create a premium CTA section.

Headline:

"Let's Create a Space
Worth Remembering."

Supporting text:

"Talk to our team about furniture, interior projects,
and custom requirements."

Buttons:

VIEW COLLECTION
CONTACT US

Optional:
WhatsApp button.

==================================================
17. NEWSLETTER
==================================================

Dark or ivory section.

Headline:

"Stay Inspired."

Text:

"Receive new collections, design stories, and inspiration."

Email input.

Button:

SUBSCRIBE

Keep it minimal.

==================================================
18. FOOTER
==================================================

Large footer.

Logo:

SINARINDAHTEKNIK

Columns:

COLLECTION
Furniture
Lighting
Decor
Outdoor
Accessories

COMPANY
About
Our Story
Projects
Contact

HELP
FAQ
Shipping
Returns
Privacy

SOCIAL
Instagram
Facebook
Pinterest

Bottom:

© 2026 SinarIndahTeknik
All Rights Reserved.

==================================================
19. ANIMATION SYSTEM
==================================================

Use GSAP carefully.

IMPORTANT:
Animation must feel luxurious, NOT like a flashy tech website.

Use:

ScrollTrigger
gsap.to()
gsap.from()
stagger

Recommended:

Section reveal:
opacity: 0 → 1
y: 40 → 0

duration:
0.8 - 1.2s

ease:
power3.out

Images:
scale 1.04 → 1

Hero:
image scale 1.08 → 1

Text:
opacity 0 → 1
y 30 → 0

Product hover:
image scale 1 → 1.03

Navigation:
smooth background transition.

Avoid:
- excessive bouncing
- rotating elements
- dramatic parallax
- excessive text animations
- scroll hijacking

Respect:

prefers-reduced-motion

==================================================
20. LAYOUT SYSTEM
==================================================

Maximum content width:

1440px

Desktop horizontal padding:

48px - 72px

Tablet:

32px

Mobile:

20px

Section vertical spacing:

Desktop:
120px - 180px

Tablet:
90px - 120px

Mobile:
70px - 100px

Use CSS Grid extensively.

Do not create everything with flexbox.

==================================================
21. RESPONSIVE DESIGN
==================================================

Desktop:
1440+
Full editorial layouts.

Laptop:
1024 - 1439
Reduce spacing and image size.

Tablet:
768 - 1023
Simplify grids.

Mobile:
<768

Important:

Do NOT simply shrink desktop.

Redesign sections for mobile.

Hero:
90vh

Category:
2-column

Products:
2-column

Editorial:
1-column

Navigation:
hamburger

Typography:
fluid using clamp()

Images:
aspect-ratio controlled.

==================================================
22. UX
==================================================

The website is NOT a marketplace.

It should feel like:
DIGITAL SHOWROOM.

Primary actions:

Explore Collection
View Product
View Details
Contact Us

Avoid:
"BUY NOW" everywhere.

For premium furniture,
"INQUIRE" or "VIEW DETAILS"
can feel more appropriate.

==================================================
23. PRODUCT DETAIL PAGE
==================================================

Create:

/products/[slug]

Layout:

LEFT:
Large product gallery

RIGHT:
Product information

Product name
Category
Material
Dimensions
Description
Price / inquiry
CTA

"Request Information"

Below:

Details
Materials
Dimensions
Care Instructions

Related Products

Use sticky product information on desktop.

==================================================
24. COLLECTION PAGE
==================================================

Create:

/collections/[slug]

Header:

Collection title
Description

Large editorial banner.

Below:

Filter
Sort

Product grid.

Desktop:
4 columns.

Tablet:
3 columns.

Mobile:
2 columns.

Filters should be clean and minimal.

==================================================
25. PERFORMANCE
==================================================

VERY IMPORTANT.

Do not destroy performance with animations.

Use:
- next/image
- lazy loading
- code splitting
- dynamic imports where useful
- optimized GSAP usage
- avoid huge JS bundles
- avoid unnecessary dependencies

Hero image can use priority loading.

All other images:
lazy.

==================================================
26. SEO
==================================================

Metadata:

Title:

SinarIndahTeknik — Premium Furniture & Interior

Description:

"Discover refined furniture, lighting, and interior pieces
designed to bring timeless character to modern spaces."

Use:
- semantic HTML
- proper H1
- H2 hierarchy
- alt text
- OpenGraph
- sitemap
- robots.txt

==================================================
27. ACCESSIBILITY
==================================================

Must support:

keyboard navigation
visible focus states
semantic HTML
ARIA only when necessary
alt text
sufficient contrast
reduced motion

==================================================
28. COMPONENT ARCHITECTURE
==================================================

Suggested:

components/
    layout/
        Header.tsx
        Footer.tsx

    home/
        Hero.tsx
        CategoryGrid.tsx
        FeaturedProducts.tsx
        BrandStory.tsx
        Materials.tsx
        Inspiration.tsx
        RoomCollection.tsx
        BrandValues.tsx
        Newsletter.tsx

    product/
        ProductCard.tsx
        ProductGallery.tsx
        ProductInfo.tsx
        RelatedProducts.tsx

    ui/
        Button.tsx
        SectionHeading.tsx
        ImageReveal.tsx
        AnimatedText.tsx

app/
    page.tsx
    products/
    collections/
    about/
    contact/

lib/
    products.ts
    collections.ts

==================================================
29. DATA
==================================================

Create realistic mock data.

At least:

20 furniture products

5 lighting products

5 decor products

5 outdoor products

Each:

id
slug
name
category
price
material
dimensions
description
images
featured
new

==================================================
30. FINAL DESIGN TEST
==================================================

Before considering the task complete:

Check the homepage at:

1440px
1280px
1024px
768px
390px

Verify:

- No horizontal overflow
- No broken images
- No layout jumps
- Header works
- Mobile menu works
- Product cards work
- Animations work
- Reduced motion works
- Images are optimized
- Typography is consistent

==================================================
31. MOST IMPORTANT DESIGN RULE
==================================================

DO NOT make this look like a generic furniture ecommerce template.

The result should resemble:

A PREMIUM INTERIOR DESIGN MAGAZINE
+
A DIGITAL FURNITURE SHOWROOM
+
A MODERN LUXURY BRAND

Think:

large photography
quiet colors
beautiful typography
asymmetrical layouts
generous whitespace
subtle animation
high-quality product presentation.

The website should look expensive without trying too hard.

==================================================
32. IMPLEMENTATION PRIORITY
==================================================

Build in this order:

1. Design system
2. Header
3. Hero
4. Category section
5. Product collection
6. Brand story
7. Materials section
8. Inspiration section
9. Room collection
10. Brand values
11. CTA
12. Newsletter
13. Footer
14. Product detail
15. Collection page
16. Responsive optimization
17. GSAP refinement
18. Performance optimization
19. SEO

Do not stop after creating a static mockup.

Implement a functional website with real routing,
working navigation, responsive layouts,
product data, and reusable components.
