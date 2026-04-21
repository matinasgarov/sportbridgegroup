# SportBridge Group Website — Design Spec
> Date: 2026-04-21

---

## 1. Overview

A bilingual (EN / AZ) marketing website for SportBridge Group LLC — an international sports recruitment and advisory firm. The site positions the brand as a premium, trusted advisor across three service lines: Strategic Consulting, Professional Search, and Career Development.

**Primary goals:**
- Establish credibility with sports organizations (B2B) and professionals (B2C)
- Communicate three core services clearly
- Capture leads via a working contact form
- Deliver a cinematic, editorial visual experience aligned with the brand brief

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSR/SSG, SEO-ready, Vercel-native |
| Styling | Tailwind CSS | Utility-first, fast iteration |
| Animations | Framer Motion | Scroll reveals, staggered hero, hover states |
| i18n | next-intl | App Router compatible, file-based translations |
| Email | Resend | Simple API, generous free tier |
| Deployment | Vercel | Zero-config for Next.js, custom domain support |

---

## 3. Site Structure

```
/[locale]                      ← en | az (default: en)
  /                            → Homepage
  /about                       → About Us
  /services                    → Services Overview
    /services/consulting        → Sports Strategic Consulting
    /services/search            → Sports Professional Search
    /services/career            → Career Development
  /contact                     → Contact

/api/contact/route.ts          → Resend email handler
```

**Locale routing:** next-intl middleware intercepts all requests. `/` redirects to `/en`. Language switcher navigates to the same page in the alternate locale.

---

## 4. Content & i18n

- All user-facing strings stored in `messages/en.json` and `messages/az.json`
- No hardcoded copy in components — everything via `useTranslations()`
- Translation keys mirror the site structure: `hero.headline`, `services.consulting.title`, etc.
- Placeholder translations for AZ (to be filled in by client)

---

## 5. Navigation

**Component:** `Navbar` — sticky, full-width.

**Two visual states:**
1. **On hero (top of page):** Transparent background, white text/links
2. **After scroll:** Frosted glass (`bg-white/80 backdrop-blur-md`), dark text

**Contents:**
- Left: `SPORTBRIDGE GROUP` wordmark (links to `/`)
- Center: `About` · `Services` (with hover dropdown) · `Contact`
- Right: EN | AZ toggle pill — active locale highlighted in brand blue

**Services dropdown:** Appears on hover, lists three subpages: Consulting · Search · Career Development.

**Mobile:** Hamburger menu, full-screen overlay with same links + language toggle.

---

## 6. Homepage Sections

### [1] Hero
- Full viewport, dark navy background (`#0B1120`)
- Animated gradient mesh or subtle particle network in background
- Display headline: *"Building Bridges Between Talent and Sport."*
- Subheadline + one-line company description
- Two CTAs: `Our Services` (solid blue) | `Let's Connect` (outlined)
- **Animation:** Staggered `fadeInUp` on headline → subheadline → CTAs (150ms intervals)

### [2] Mission Strip
- White background, centered, generous vertical padding
- Large italic quote: *"To build long-term bridges between organizations and talent across global sport markets."*
- Caption: `Founded in 2026 · Baku, Azerbaijan · Global Reach`
- **Animation:** fade-in on scroll into view

### [3] Services (3 cards)
- Off-white background (`#F4F6F9`)
- Three cards: icon + title + short description + `Learn More →` link
- Card hover: lift shadow + blue left border accent
- **Animation:** Cards stagger-in with `whileInView` (100ms delays)

### [4] Who We Work With
- White background, two-column split layout
- Left: Organizations (federations, clubs, academies, institutions, ecosystem builders)
- Right: Individuals (athletes, coaches, executives, agents & scouts)
- Clean icon list design (`⚡` or custom SVG icons)

### [5] Manifesto Strip
- Full-width dark navy background
- Stacked bold brand statements:
  - *"Careers in sport deserve as much strategy as competition."*
  - *"The right people shape the future of sport."*
  - *"A sports career is a journey — not just a contract."*
- **Animation:** lines animate in sequentially on scroll

### [6] Collaboration / CTA
- Light blue tint background (`#E8F0FF`)
- Heading: *"Open for collaboration"*
- Short list of who they welcome
- Bold CTA button: *"Let's Shape the Future of Sport Together →"* (links to `/contact`)

### [7] Footer
- Dark navy background
- Row: wordmark · nav links · LinkedIn
- Below: address + copyright line
- `SportBridge Group © 2026 · All Rights Reserved`

---

## 7. Inner Pages

All inner pages share a common layout:
- Sticky `Navbar`
- **Page hero:** Dark navy, shorter than homepage (~40vh), page title + subtitle
- Content sections (page-specific)
- `Footer`

### About
- Company story paragraph
- Mission statement (large format)
- Values section (3–4 values as cards)
- Team placeholder section (to be filled in later)

### Services Overview (`/services`)
- Three large cards linking to subpages, same as homepage section [3]

### Service Subpages (`/services/consulting`, `/search`, `/career`)
Each contains:
- Service headline (from brief key messages)
- Description (who it's for, what we do)
- Key message quote (large, styled)
- Who it serves (list)
- CTA → Contact

### Contact (`/contact`)
- **Dark strip at top:** address · LinkedIn · website (horizontal row)
- **Full-width form below:** Name · Email · Organisation/Role (optional) · Message
- All fields required except Organisation/Role
- Submit → `POST /api/contact` → Resend sends email
- Success: animated checkmark toast notification
- Error: inline error message if send fails

---

## 8. Contact Form — Backend

**Route:** `app/api/contact/route.ts`

**Flow:**
1. Validate required fields server-side (name, email, message)
2. Send via Resend SDK to `process.env.CONTACT_EMAIL`
3. Return `200` on success, `400` on validation error, `500` on send failure

**Environment variables (Vercel dashboard):**
- `RESEND_API_KEY`
- `CONTACT_EMAIL` → `matinasgarov21@gmail.com`

---

## 9. Animations Summary

| Element | Framer Motion API | Detail |
|---|---|---|
| Hero text | `variants` + `staggerChildren` | `fadeInUp`, 150ms stagger |
| Scroll reveals | `whileInView` + `viewport once` | `fadeInUp`, 60px Y offset |
| Service cards | `whileInView` stagger | 100ms per card |
| Nav transition | `useScroll` + `useMotionValue` | Opacity/blur on scroll |
| CTA button | `whileHover` | Scale 1.02 + background fill |
| Manifesto lines | `whileInView` stagger | Sequential fade-in |
| Contact success | `AnimatePresence` | Checkmark fade-in |

---

## 10. Visual Design System

Directly from brand brief:

**Colors:**
- Primary BG: `#FFFFFF` · Secondary BG: `#F4F6F9` · Dark BG: `#0B1120`
- Brand Blue: `#1A4FBF` · Bright Blue: `#2E6FE8` · Steel Gray: `#4B5A72`
- Light Gray: `#CBD5E1` · Accent: `#E8F0FF`
- Text Dark: `#0B1120` · Text Mid: `#3D4E66` · Text Light: `#FFFFFF`

**Typography (Google Fonts):**
- Display: `Syne` (700, 800) — hero headlines
- Heading: `DM Sans` (500, 600) — section titles
- Body: `DM Sans` (300, 400) — paragraphs
- Label: `Space Mono` — tags, small caps, labels

---

## 11. Out of Scope (this iteration)

- Team bios (placeholder section only)
- Case studies
- Partner logos / logo ticker
- Blog / news section
- Authentication or user accounts
- CMS integration
- Rate limiting on contact form
- Analytics (can add Vercel Analytics later with one line)

---

## 12. Assets

All images are placeholders for now. Real assets (logo, team photos, partner logos) to be swapped in by client in a future iteration. Use gradient placeholders or abstract geometric shapes consistent with the dark navy + blue palette.
