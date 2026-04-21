# SportBridge Group — Website Brief
> Complete reference document for design and development

---

## 1. Company Overview

| Field | Details |
|---|---|
| **Company Name** | SportBridge Group LLC |
| **Type** | International Sports Recruitment & Advisory Firm |
| **Industry** | Staffing & Recruiting (Sports) |
| **Founded** | 2026 |
| **Team Size** | 2–10 employees |
| **Website** | https://sportbridgegroup.com/ |
| **HQ** | Asaf Zeynalli 16, 17, Baku, AZ1000, Azerbaijan |

---

## 2. Mission Statement

> **"To build long-term bridges between organizations and talent across global sport markets."**

---

## 3. Core Services

### 3.1 — Sports Strategic Consulting
Advising sports organizations on strategy, governance, internationalization, and organizational development.
- **Who it's for:** Federations, leagues, clubs, academies, public institutions, development agencies
- **What we do:** Strategic planning & governance · International growth & partnerships · Organizational & leadership development
- **Key message:** *"Global sport markets are evolving fast — organizations that adapt thoughtfully will lead the next chapter."*

### 3.2 — Sports Professional Search
Identifying, evaluating, and placing athletes, coaches, and executives in roles that match both performance goals and long-term vision.
- **Who we connect:**
  - Athletes ↔ Clubs & Academies
  - Coaches ↔ Teams & Federations
  - Executives ↔ Sports Organizations worldwide
- **Key message:** *"The right people shape the future of sport."*
- **Differentiator:** Focus goes beyond placement — long-term fit, shared vision, sustainable success.

### 3.3 — Sports Professional Career Development
Supporting sport professionals with career planning, international mobility, and leadership development throughout their journey.
- **Who it's for:** Athletes, coaches, and sport executives at all career stages
- **What we do:** Career planning & international mobility · Personal positioning & leadership growth · Long-term career sustainability
- **Key message:** *"A sports career is a journey — not just a contract."*

---

## 4. Target Audience

### Organizations (B2B)
- Sports federations & leagues
- Football/sports clubs and academies
- Sports institutions & public development agencies
- Consultants and ecosystem builders

### Individuals (B2C)
- Athletes exploring international moves
- Coaches seeking new opportunities
- Sports executives in career transition
- Agents, scouts, and HR professionals in sport

---

## 5. Brand Voice & Tone

| Attribute | Description |
|---|---|
| **Tone** | Professional yet human, strategic yet warm |
| **Style** | Confident, forward-thinking, collaborative |
| **Avoid** | Corporate jargon, aggressive sales language |
| **Feel** | Like a trusted advisor, not a vendor |

### Recurring Brand Phrases
- *"Building long-term bridges"*
- *"Sustainable growth / sustainable success"*
- *"Global sport markets"*
- *"Long-term fit"*
- *"Careers in sport deserve as much strategy as competition"*
- *"Let's shape the future of sports together"*
- *"The best strategies are built together with the ecosystem"*

---

## 6. Key Messaging Headlines (use across site)

- **Hero:** *"Building Bridges Between Talent and Sport."*
- **Sub-hero:** *"An international sports recruitment and advisory firm connecting athletes, coaches, and executives with organizations worldwide."*
- **Service 1:** *"The right people shape the future of sport."*
- **Service 2:** *"A sports career is a journey — not just a contract."*
- **Service 3:** *"Global sport markets are evolving fast."*
- **CTA:** *"Let's shape the future of sports together."*
- **Collaboration:** *"We believe the best strategies are built together with the ecosystem."*

---

## 7. Visual Design System

### 7.1 Design Philosophy
- **Style:** Cinematic, premium, editorial — inspired by [sequel.co](https://www.sequel.co/)
- **Feel:** Bold typography, generous white space, scroll-driven storytelling
- **Energy:** Dynamic and attention-grabbing on load, refined and focused on scroll
- **NOT:** Generic corporate blue, stock-photo-heavy, cluttered

### 7.2 Color Palette

```
Primary Background:   #FFFFFF  (Pure White)
Secondary Background: #F4F6F9  (Cool Off-White / Light Gray)
Dark Background:      #0B1120  (Deep Navy — for hero & footer sections)

Primary Blue:         #1A4FBF  (Brand Blue — strong, confident)
Secondary Blue:       #2E6FE8  (Brighter Blue — CTAs, highlights)
Steel Gray:           #4B5A72  (Supporting text, secondary elements)
Light Gray:           #CBD5E1  (Borders, dividers)
Accent:               #E8F0FF  (Very light blue tint — hover states, cards)

Text Dark:            #0B1120  (Headings on white)
Text Mid:             #3D4E66  (Body text)
Text Light:           #FFFFFF  (Text on dark sections)
```

### 7.3 Typography

```
Display / Hero Font:   "Syne" or "Bebas Neue" — Bold, architectural, commanding
Heading Font:          "DM Sans" — Clean, modern, professional
Body Font:             "Inter" or "DM Sans" — Highly readable
Accent / Label Font:   "Space Mono" or "IBM Plex Mono" — For tags, labels, small caps

Import from Google Fonts:
  - Syne (weights: 400, 600, 700, 800)
  - DM Sans (weights: 300, 400, 500, 600)
```

### 7.4 Animation & Interaction

| Element | Animation |
|---|---|
| **Page load** | Staggered fade-in + subtle upward slide for hero text |
| **Scroll reveals** | Elements animate in as they enter viewport (fade + translateY) |
| **Service cards** | Hover: lift shadow + subtle blue left border |
| **Counters/Numbers** | Count-up animation on scroll into view |
| **Navigation** | Transparent on top → white/frosted glass on scroll |
| **CTA buttons** | Smooth background fill on hover, slight scale |
| **Section transitions** | Smooth parallax between sections |
| **Logo ticker** | Horizontal scrolling marquee (partner logos, sport types) |

### 7.5 Layout Principles

- **Generous white space** — let content breathe
- **Full-viewport hero** — immediate impact on load
- **Alternating sections** — white ↔ dark navy, keeping rhythm
- **Asymmetric layouts** — avoid perfectly centered everything
- **Large bold numbers** — stat sections (global reach, placements, etc.)
- **Card grids** — for services, use image + text cards
- **Sticky nav** — frosted glass effect after scroll

---

## 8. Website Structure (Sitemap)

```
/                  → Homepage
/about             → About Us
/services          → Services Overview
  /services/consulting        → Sports Strategic Consulting
  /services/search            → Sports Professional Search
  /services/career            → Career Development
/contact           → Contact / Let's Connect
```

---

## 9. Homepage Section Flow

```
[1] HERO
    - Full viewport, dark navy background
    - Large display headline: "Building Bridges Between Talent and Sport."
    - Subheadline + brief company description
    - Two CTAs: "Our Services" | "Let's Connect"
    - Subtle animated background (gradient mesh or particle network)

[2] INTRO / MISSION STRIP
    - White background, centered
    - Mission statement in large italic quote style
    - "Founded in 2026 · Baku, Azerbaijan · Global Reach"

[3] SERVICES (3 cards)
    - Dark navy or off-white background
    - Three cards: Consulting · Search · Career Development
    - Icon + title + short description + "Learn More" link
    - Animate in on scroll

[4] WHO WE WORK WITH (split layout)
    - Left: Organizations (federations, clubs, academies, institutions)
    - Right: Individuals (athletes, coaches, executives)
    - Clean icon list design

[5] KEY MESSAGES / MANIFESTO STRIP
    - Full-width, dark background
    - Scrolling or stacked bold statements
    - E.g. "Careers in sport deserve as much strategy as competition."

[6] COLLABORATION / CTA SECTION
    - White background
    - "Open for collaboration" messaging
    - List of who they welcome
    - Bold CTA button: "Let's Shape the Future of Sport Together"

[7] FOOTER
    - Dark navy
    - Logo · Navigation links · Address · Social links
    - Tagline: "SportBridge Group © 2026 · All Rights Reserved"
```

---

## 10. Contact Information

- **Address:** Asaf Zeynalli 16, 17, Baku, AZ1000, Azerbaijan
- **Website:** https://sportbridgegroup.com/
- **LinkedIn:** SportBridge Group

---

## 11. Hashtags / SEO Keywords

`Sports Recruitment` · `Athlete Representation` · `Executive Search in Sport` · `International Sports Consulting` · `Career Development` · `Federation Advisory` · `Sports Professional Search` · `Sports Strategic Consulting` · `Global Sports` · `Sports Leadership`

---

## 12. Reference & Inspiration

| Source | What to take from it |
|---|---|
| [sequel.co](https://www.sequel.co/) | Cinematic hero, bold typography, scroll animations, dark/light contrast, editorial card layouts, clean navbar |
| Brand constraint | Blue (#1A4FBF) and steel gray must anchor the palette |
| Tone constraint | Premium but human — not cold tech, not casual startup |

---

*Document compiled for Claude Code. More content (team bios, case studies, partner logos, images) to be added in future iterations.*
