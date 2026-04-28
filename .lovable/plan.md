# Sri Kanth Photo Studio — Website Plan

A polished, photography-focused marketing site for Sri Kanth Photo Studio (Repalle). Dark cinematic theme using the brand's red/black/white palette from the logo, with smooth scroll-reveal animations, hover effects, and WhatsApp-driven lead capture.

## Pages & Routes

Each section gets its own route file (better SEO + per-page metadata):

- `/` — Home
- `/about` — About
- `/services` — Services grid
- `/services/$slug` — Dynamic service detail page (wedding, baby-shoot, puberty, birthday, housewarming)
- `/gallery` — Filterable gallery
- `/contact` — Contact info + WhatsApp form

A shared header (logo + nav) and footer render on every page via the root layout.

## Home Page

- **Hero**: Full-screen slideshow (3 rotating images: wedding, baby shoot, cinematic) with dark overlay, animated tagline "Capturing Moments, Creating Memories", subtext, and two CTAs — **Book Now** (opens WhatsApp to +91 8978104144) and **View Services**.
- **About Preview**: Two-column section with photographer image + intro copy and "Read More" → /about.
- **Services Preview**: 5 clickable cards with hover lift + image zoom, each linking to its detail page. "View All Services" button.
- **Why Choose Us strip**: 20+ Years Experience · Cinematic Quality · Affordable Packages · Professional Equipment.
- **Contact Preview**: Phone, email, address with quick WhatsApp button.

## About Page

Full studio story (founded 9 Nov 2021, 20+ yrs experience), highlights checklist, mission statement, and CTA to contact.

## Services Page

Grid of 5 service cards (image, title, short description, "View Details" button). Each links to `/services/$slug`.

## Service Detail Pages (dynamic)

One template renders all 5 services from a data file:
1. Wedding Photography & Videography — pre-wedding, full coverage, cinematic video, album design
2. Baby Shoot
3. Puberty Functions
4. Birthday Events
5. Housewarming Ceremony

Each page shows hero image, full description, included items list, image gallery for that service, and "Back to Services" + "Book on WhatsApp" buttons.

## Gallery Page

Category filter tabs (All · Weddings · Baby Shoots · Events · Cinematic). Masonry/grid with hover zoom and click-to-open lightbox.

## Contact Page

- Studio info block (phone, email, full Repalle address)
- Embedded map placeholder
- Contact form: Name, Email, WhatsApp Number, Service dropdown, Message → on submit, opens `https://wa.me/918978104144` with the formatted message
- Social links: Instagram (×2), YouTube, Facebook

## Global Features

- **Sticky floating WhatsApp button** (bottom-right, all pages)
- **Mobile call button** (bottom-left on small screens)
- **Scroll-to-top on route change**
- **Scroll reveal animations** (Framer Motion) on sections
- **Hover zoom** on all gallery/service images
- **Lazy-loaded images**
- **Per-page SEO meta** (title, description, og:title, og:description, og:image where relevant)
- **Footer**: Studio info, quick links, social icons, copyright + "Made with ♥ by StaffArc" credit

## Design System

- **Palette**: Black background (#0a0a0a), red primary (matching logo crimson), white text, muted gray for secondary text
- **Typography**: Elegant serif for headings (Playfair Display), clean sans-serif for body (Inter)
- **Logo**: Provided logo placed in header and footer (copied to `src/assets/`)
- **Effects**: Card lift on hover, image zoom on hover, smooth fade/slide reveals on scroll, red accent underlines on active nav
- **Tailwind theme** updated in `src/styles.css` with the new dark palette and red primary tokens (oklch values)

## Technical Notes

- TanStack Start file-based routing — one route file per page; service detail uses `services.$slug.tsx` with a local data array (no DB needed)
- Framer Motion for scroll reveals and transitions
- WhatsApp links use `https://wa.me/918978104144?text=...` (URL-encoded)
- Scroll-to-top implemented via TanStack Router's `useLocation` (not react-router-dom)
- Per-route `head()` exports for SEO; root route notFoundComponent + router defaultErrorComponent already in place
- Placeholder hero/service/gallery images sourced from Unsplash photography categories until the studio provides real photos
- Logo `SRIKANTH_PHOTO_STUDIO-01.jpg` copied into `src/assets/` and imported as ES module

## Out of Scope (can add later)

- Real photo uploads (using Unsplash placeholders for now — easy swap)
- Backend form storage (form goes directly to WhatsApp)
- Admin/CMS for editing content
- Online booking/payments
