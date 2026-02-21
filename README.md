# Coffee Hub

A premium, coffee-focused marketing site for a specialty café. Built with Next.js, smooth scrolling, and a custom design system.

## Features

- **Home:** Hero, craft section, origin/sourcing, featured menu carousel, signature experience, gallery, quote section, testimonials
- **Full menu page** (`/menu`) with detailed category view
- **Offers drawer** (navbar) and **full-screen mobile menu** (shadcn/Vaul)
- **Sticky WhatsApp** button (configurable number)
- **Custom cursor** on desktop, Lenis smooth scroll, Framer Motion animations

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4**, design tokens (espresso, cream, caramel, foam)
- **Framer Motion** — scroll and hover animations
- **Lenis** + GSAP ScrollTrigger — smooth scrolling
- **shadcn/ui** (Radix, Vaul) — drawers, components
- **Lucide React** — icons
- **Cormorant Garamond** + **DM Sans** — typography

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Install and run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm run start
```

### Optional: WhatsApp button

Set your number so the sticky WhatsApp button links correctly:

```env
# .env.local
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

Use country code + number, no spaces or `+`. If unset, the button uses a placeholder.

## Project structure

- `app/` — routes (`page.tsx`, `menu/`, `layout.tsx`, `globals.css`)
- `components/` — `layout` (Navbar, Footer), `sections` (Hero, FeaturedMenu, etc.), `cursor`, `motion`, `ui` (shadcn)
- `lib/` — Lenis provider, menu data, utils

## Deploy

Deploy on [Vercel](https://vercel.com) (or any Node host). No extra config needed; set `NEXT_PUBLIC_WHATSAPP_NUMBER` in the project environment if you use the WhatsApp button.
