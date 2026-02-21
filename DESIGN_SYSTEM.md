# Coffee Hub — Design System

A full design system for a premium, coffee-only brand experience. No visual carryover from the original clone.

---

## 1. Brand Direction

- **Name:** Coffee Hub  
- **Theme:** Premium coffee culture, modern specialty café, warm, immersive, atmospheric  
- **Mood:** Warm • Crafted • Slow living • Artisan • Premium • Minimal luxury  
- **Feeling:** “I entered a premium coffee brand world.”

---

## 2. Color System

All new. No reuse of previous palette.

| Role | Token | Value | Usage |
|------|--------|--------|--------|
| Primary | `--espresso` | Deep espresso brown | Nav, footer, primary surfaces |
| Primary soft | `--espresso-soft` | Softer brown | Cards, overlays |
| Background | `--cream` | Off-white | Page background |
| Background warm | `--cream-warm` | Warm off-white | Section alternates |
| Accent | `--caramel` | Warm caramel | CTAs, highlights, links |
| Accent glow | `--caramel-glow` | Lighter caramel | Hover states |
| Foam light | `--foam` | Soft cream (foam) | Gradients, subtle fills |
| Foam gradient | — | cream → foam → caramel (soft) | Hero, section backgrounds |

All defined in `globals.css` with oklch for consistency. Vignette and grain use design tokens.

---

## 3. Typography

New scale and fonts. Strong hierarchy, large cinematic headings.

| Role | Font | Use |
|------|------|-----|
| Editorial / Display | **Cormorant Garamond** | Headlines, section titles, hero |
| Body | **DM Sans** | Body copy, captions, UI |

- **Scale:** Large cinematic H1 (clamp 2.5rem → 6rem), clear H2/H3 steps, readable body (1rem–1.125rem).  
- **Weight:** Editorial 400–600, body 400–500.  
- **Line height:** Headlines tight (1.1–1.2), body relaxed (1.6–1.7).

CSS variables: `--font-editorial`, `--font-sans` mapped in theme.

---

## 4. Spacing & Layout

- **Section padding:** `py-24 md:py-32 lg:py-40` (new rhythm).  
- **Container:** `max-w-6xl` or `max-w-7xl`, horizontal padding `px-5 md:px-10 lg:px-12`.  
- **Component gaps:** 8px base, 16px, 24px, 32px, 48px (no reuse of old compact scale).

---

## 5. Components (Rebuilt)

Each module is recreated from scratch:

| Module | Purpose | New concept |
|--------|---------|-------------|
| **Navbar** | Global nav + reserve | Minimal bar, editorial wordmark “Coffee Hub”, underline indicator, pill CTA. New hover (soft scale + underline). |
| **Hero** | Entry experience | Coffee-focused story: cinematic bg (video/imagery), single large editorial line, supporting line, immersive entrance (staggered line reveal + parallax). Premium CTA (magnetic). |
| **Menu cards** | Product categories | Coffee-only (Espresso, Pour Over, Cold Brew, Single Origin, Pastries, Merch). New card: rounded-2xl/3xl, foam gradient overlay, type on bottom, hover: scale + overlay shift. |
| **Signature / About** | Brand story | Full-bleed coffee imagery, centered editorial headline + body. Scroll-in with parallax and opacity. |
| **Gallery** | Moments | Editorial title “Moments”. Grid with new gap and rounded corners. Cards: lift + subtle shadow on hover. Lightbox: dark overlay, smooth layout animation. |
| **Testimonials** | Social proof | “From the regulars” tone. New card: soft shadow, caramel accent quote mark, avatar + name. Horizontal scroll, pause on hover. |
| **CTA blocks** | Reserve / Visit | Full-width or inset blocks with caramel CTA, editorial headline. |
| **Footer** | Contact + map | Two-column: wordmark + tagline, address/hours/contact. Map in card with new border. Divider and copyright. |

All use new spacing, new card styles, new hover states, new animation behavior.

---

## 6. Motion Language

Consistent, branded motion. No generic fade-ins only.

- **Reveals:** Staggered by line or by element (0.06–0.12s delay steps). Easing: `[0.22, 1, 0.36, 1]` or custom cubic.  
- **Scroll:** Section entry via `whileInView`: opacity + y (e.g. 24–40px), `amount: 0.2`–`0.3`.  
- **Parallax:** Subtle `useScroll` + `useTransform` for background or decorative layers (e.g. hero, about).  
- **Cinematic section entry:** First child enters, then content in sequence; optional short delay before CTA.  
- **Hover:** Scale 1.02–1.04, transition 300–400ms; buttons use magnetic or “expand” cursor state.

---

## 7. Cursor System

Custom cursor: premium, distinct.

- **Default:** Small dot or ring (e.g. 8–10px), smooth trailing (lerp ~0.12).  
- **Hover (links/buttons):** Ring expands (e.g. 36–44px), optional label “View” / “Reserve” on primary CTAs.  
- **Magnetic:** Buttons pull cursor slightly (magnetic radius ~60–80px), ring follows with smooth spring.  
- **Gallery:** Larger ring + “View” text.  
- Implemented in `CustomCursor.tsx`; hidden on touch.

---

## 8. 3D & Depth

Lightweight 3D to support atmosphere, not distract.

- **Floating coffee beans:** Small spheres in 3D scene; slow float + gentle rotation.  
- **Rotating cup:** Single cup (or vessel) with subtle rotation / float in hero or dedicated section.  
- **Depth layers:** Parallax backgrounds (CSS or Framer) behind sections; optional soft gradient or blurred shapes.  
- **Scene placement:** Hero right side or “About” section; low poly, warm materials (caramel/cream tones).  

3D implemented in `CoffeeScene.tsx`; colors and materials use design tokens.

---

## 9. Interaction Principles

- **Reserve / primary CTA:** Always visible (nav + footer). Magnetic cursor on desktop.  
- **Anchors:** Smooth scroll (Lenis) to #menu, #signature, #gallery, #reviews.  
- **Gallery:** Click to lightbox; close by overlay or button.  
- **Sound:** Ambience toggle; same placement, restyled with new colors and shape.  
- **Mobile:** Nav collapses to drawer; same content and hierarchy.

---

## 10. File & Token Usage

- **Design tokens:** `app/globals.css` (`:root`).  
- **Theme:** Tailwind theme extends with `--color-*` and `--font-*` from globals.  
- **Components:** Use `var(--espresso)`, `var(--cream)`, `var(--caramel)`, `var(--foam)`, etc. No hardcoded legacy palette.  
- **Motion:** Framer Motion for components; GSAP/ScrollTrigger only where needed for parallax/scroll-linked effects.

---

*This design system defines the full Coffee Hub rebuild. Every module is implemented to match this spec; no visual similarity to the original clone remains.*
