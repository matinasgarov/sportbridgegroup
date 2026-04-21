# SportBridge Group Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete SportBridge Group bilingual (EN/AZ) marketing website with Next.js, Tailwind CSS, Framer Motion, next-intl, and Resend.

**Architecture:** Next.js App Router with `app/[locale]/` routing handled by next-intl middleware. All pages are async server components; interactive pieces (Navbar, ContactForm, animated sections) are client components. All copy lives in `messages/en.json` and `messages/az.json` — no hardcoded strings in components.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, next-intl, Resend, Vitest, React Testing Library, Vercel.

---

## File Map

```
i18n/
  routing.ts          ← locale config (en | az)
  navigation.ts       ← typed Link/useRouter/usePathname
  request.ts          ← server-side getRequestConfig

middleware.ts         ← next-intl locale routing
next.config.ts        ← withNextIntl wrapper
vitest.config.ts      ← test runner config
vitest.setup.ts       ← @testing-library/jest-dom import

messages/
  en.json             ← all English strings
  az.json             ← all Azerbaijani strings

lib/
  motion.ts           ← Framer Motion variants (fadeInUp, staggerContainer, fadeIn)

app/
  globals.css         ← Google Fonts import + Tailwind base/components/utilities
  [locale]/
    layout.tsx        ← NextIntlClientProvider + Navbar + Footer shell
    page.tsx          ← Homepage (imports all 6 section components)
    about/page.tsx    ← About page
    services/
      page.tsx        ← Services overview (reuses ServicesSection)
      consulting/page.tsx
      search/page.tsx
      career/page.tsx
    contact/page.tsx  ← Contact page with stacked layout
  api/
    contact/
      route.ts        ← POST handler: validates + sends via Resend
      route.test.ts   ← Vitest unit tests for the API route

components/
  layout/
    Navbar.tsx        ← sticky, transparent→frosted, services dropdown, lang toggle, mobile overlay
    Footer.tsx        ← dark navy, nav links, address, tagline
    PageHero.tsx      ← shared inner-page hero (dark navy, 40vh, title + subtitle)
  sections/
    Hero.tsx          ← full-viewport dark hero, gradient mesh, staggered animation
    MissionStrip.tsx  ← white bg, centered italic quote
    ServicesSection.tsx ← 3-card grid, hover effects, scroll animate-in
    WhoWeWorkWith.tsx ← 2-column split, orgs + individuals
    ManifestoStrip.tsx ← dark navy, stacked bold statements, sequential animate-in
    CollaborationCTA.tsx ← light blue accent bg, CTA button
    ServiceDetail.tsx ← shared layout for consulting/search/career subpages
    ContactForm.tsx   ← client form: fetch /api/contact, success/error states
  ui/
    AnimatedSection.tsx ← whileInView fadeInUp wrapper
```

---

### Task 1: Bootstrap Next.js project

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `.gitignore`, `.env.local`

- [ ] **Step 1: Scaffold in the existing project directory**

Run from `C:\Users\Matin Asgarov\Desktop\Projects\sportbridgegroup`:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --yes
```
Expected: Next.js files created alongside the existing `docs/` and `sportbridge-website-brief.md`.

- [ ] **Step 2: Install additional dependencies**
```bash
npm install framer-motion next-intl resend
npm install --save-dev vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 3: Create `.env.local`**
```
RESEND_API_KEY=your_resend_api_key_here
CONTACT_EMAIL=matinasgarov21@gmail.com
```

- [ ] **Step 4: Add `.superpowers/` to `.gitignore`**

Append to `.gitignore`:
```
.superpowers/
.env.local
```

- [ ] **Step 5: Initialise git and commit**
```bash
git init
git add -A
git commit -m "chore: bootstrap Next.js project"
```

---

### Task 2: Configure Tailwind design system

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: Replace `tailwind.config.ts`**
```ts
import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B1120', light: '#1a2540' },
        blue: {
          brand: '#1A4FBF',
          bright: '#2E6FE8',
          accent: '#E8F0FF',
        },
        gray: {
          steel: '#4B5A72',
          border: '#CBD5E1',
          mid: '#3D4E66',
          off: '#F4F6F9',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
```

- [ ] **Step 2: Replace `app/globals.css`**
```css
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply font-sans text-gray-mid bg-white; }
  h1, h2, h3, h4 { @apply text-navy; }
}

@layer utilities {
  .frosted { @apply bg-white/80 backdrop-blur-md; }
}
```

- [ ] **Step 3: Verify dev server starts**
```bash
npm run dev
```
Open http://localhost:3000. No console errors. Kill dev server (`Ctrl+C`).

- [ ] **Step 4: Commit**
```bash
git add tailwind.config.ts app/globals.css
git commit -m "chore: configure Tailwind with brand color tokens and Google Fonts"
```

---

### Task 3: Set up next-intl i18n

**Files:**
- Create: `i18n/routing.ts`
- Create: `i18n/navigation.ts`
- Create: `i18n/request.ts`
- Create: `middleware.ts`
- Modify: `next.config.ts`
- Create: `messages/en.json`
- Create: `messages/az.json`

- [ ] **Step 1: Create `i18n/routing.ts`**
```ts
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'az'],
  defaultLocale: 'en',
});

export type Locale = (typeof routing.locales)[number];
```

- [ ] **Step 2: Create `i18n/navigation.ts`**
```ts
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
```

- [ ] **Step 3: Create `i18n/request.ts`**
```ts
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) ?? routing.defaultLocale;
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
```

- [ ] **Step 4: Create `middleware.ts`**
```ts
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
```

- [ ] **Step 5: Update `next.config.ts`**

Replace the entire file:
```ts
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

export default withNextIntl({});
```

- [ ] **Step 6: Create `messages/en.json`**
```json
{
  "nav": {
    "about": "About",
    "services": "Services",
    "contact": "Contact",
    "consulting": "Strategic Consulting",
    "search": "Professional Search",
    "career": "Career Development"
  },
  "hero": {
    "headline": "Building Bridges Between Talent and Sport.",
    "subheadline": "An international sports recruitment and advisory firm connecting athletes, coaches, and executives with organizations worldwide.",
    "cta_services": "Our Services",
    "cta_connect": "Let's Connect"
  },
  "mission": {
    "quote": "To build long-term bridges between organizations and talent across global sport markets.",
    "caption": "Founded in 2026 · Baku, Azerbaijan · Global Reach"
  },
  "services": {
    "title": "Our Services",
    "consulting": {
      "title": "Sports Strategic Consulting",
      "description": "Advising sports organizations on strategy, governance, internationalization, and organizational development.",
      "tagline": "Global sport markets are evolving fast — organizations that adapt thoughtfully will lead the next chapter.",
      "learn_more": "Learn More"
    },
    "search": {
      "title": "Sports Professional Search",
      "description": "Identifying, evaluating, and placing athletes, coaches, and executives in roles that match both performance goals and long-term vision.",
      "tagline": "The right people shape the future of sport.",
      "learn_more": "Learn More"
    },
    "career": {
      "title": "Career Development",
      "description": "Supporting sport professionals with career planning, international mobility, and leadership development.",
      "tagline": "A sports career is a journey — not just a contract.",
      "learn_more": "Learn More"
    }
  },
  "who": {
    "title": "Who We Work With",
    "organizations": {
      "title": "Organizations",
      "items": ["Federations & leagues", "Clubs & academies", "Institutions & agencies", "Ecosystem builders"]
    },
    "individuals": {
      "title": "Individuals",
      "items": ["Athletes", "Coaches", "Sports executives", "Agents & scouts"]
    }
  },
  "manifesto": {
    "lines": [
      "Careers in sport deserve as much strategy as competition.",
      "The right people shape the future of sport.",
      "A sports career is a journey — not just a contract."
    ]
  },
  "collaboration": {
    "title": "Open for Collaboration",
    "description": "We welcome federations, clubs, coaches, athletes, executives, and ecosystem builders who share a vision for sustainable growth in sport.",
    "cta": "Let's Shape the Future of Sport Together"
  },
  "footer": {
    "tagline": "SportBridge Group © 2026 · All Rights Reserved",
    "address": "Asaf Zeynalli 16, 17, Baku, AZ1000, Azerbaijan",
    "linkedin": "LinkedIn"
  },
  "about": {
    "hero_title": "About Us",
    "hero_subtitle": "Building long-term bridges between organizations and talent.",
    "story_title": "Our Story",
    "story_body": "SportBridge Group was founded in 2026 with a clear mission: to connect the right people with the right organizations across global sport markets. Based in Baku, Azerbaijan, we operate internationally, bridging talent and opportunity across continents.",
    "mission_title": "Our Mission",
    "values_title": "Our Values",
    "values": [
      { "title": "Long-term thinking", "description": "We prioritize lasting fit over quick placements." },
      { "title": "Global reach", "description": "We operate across borders, cultures, and sport disciplines." },
      { "title": "Human-first", "description": "Careers and organizations are shaped by people, not transactions." },
      { "title": "Collaborative", "description": "The best strategies are built together with the ecosystem." }
    ],
    "team_title": "Our Team",
    "team_placeholder": "Team bios coming soon."
  },
  "contact": {
    "hero_title": "Let's Connect",
    "hero_subtitle": "Tell us about your organization or career goals.",
    "address": "Asaf Zeynalli 16, 17, Baku, AZ1000, Azerbaijan",
    "form": {
      "name": "Name",
      "email": "Email",
      "org": "Organisation / Role (optional)",
      "message": "Message",
      "submit": "Send Message",
      "success": "Message sent! We'll be in touch soon.",
      "error": "Something went wrong. Please try again."
    }
  },
  "services_overview": {
    "hero_title": "Our Services",
    "hero_subtitle": "Three integrated service lines built around sustainable success in sport."
  },
  "consulting_page": {
    "hero_title": "Sports Strategic Consulting",
    "hero_subtitle": "Global sport markets are evolving fast — organizations that adapt thoughtfully will lead the next chapter.",
    "for_title": "Who It's For",
    "for_items": ["Federations & leagues", "Football & sports clubs", "Academies", "Public institutions", "Development agencies"],
    "do_title": "What We Do",
    "do_items": ["Strategic planning & governance", "International growth & partnerships", "Organizational & leadership development"],
    "cta": "Work With Us"
  },
  "search_page": {
    "hero_title": "Sports Professional Search",
    "hero_subtitle": "The right people shape the future of sport.",
    "for_title": "Who We Connect",
    "for_items": ["Athletes ↔ Clubs & Academies", "Coaches ↔ Teams & Federations", "Executives ↔ Sports Organizations worldwide"],
    "do_title": "Our Approach",
    "do_items": ["In-depth evaluation beyond credentials", "Long-term fit over short-term placement", "Shared vision and sustainable success"],
    "cta": "Work With Us"
  },
  "career_page": {
    "hero_title": "Sports Professional Career Development",
    "hero_subtitle": "A sports career is a journey — not just a contract.",
    "for_title": "Who It's For",
    "for_items": ["Athletes exploring international moves", "Coaches seeking new opportunities", "Sports executives in career transition"],
    "do_title": "What We Do",
    "do_items": ["Career planning & international mobility", "Personal positioning & leadership growth", "Long-term career sustainability"],
    "cta": "Work With Us"
  }
}
```

- [ ] **Step 7: Create `messages/az.json`**
```json
{
  "nav": {
    "about": "Haqqımızda",
    "services": "Xidmətlər",
    "contact": "Əlaqə",
    "consulting": "Strateji Konsaltinq",
    "search": "Peşəkar Axtarış",
    "career": "Karyera İnkişafı"
  },
  "hero": {
    "headline": "İdman Sahəsindəki İstedadla Təşkilatlar Arasında Körpülər Qururuq.",
    "subheadline": "Atletlər, məşqçilər və menecerləri dünya üzrə idman təşkilatları ilə birləşdirən beynəlxalq idman işə götürmə və məsləhət şirkəti.",
    "cta_services": "Xidmətlərimiz",
    "cta_connect": "Əlaqə Saxlayın"
  },
  "mission": {
    "quote": "Qlobal idman bazarlarında təşkilatlarla istedadlar arasında uzunmüddətli körpülər qurmaq.",
    "caption": "2026-cı ildə əsası qoyulub · Bakı, Azərbaycan · Qlobal əhatə"
  },
  "services": {
    "title": "Xidmətlərimiz",
    "consulting": {
      "title": "İdman Strateji Konsaltinqi",
      "description": "İdman təşkilatlarına strategiya, idarəetmə, beynəlmiləlləşmə və təşkilati inkişaf sahəsində məsləhət veririk.",
      "tagline": "Qlobal idman bazarları sürətlə inkişaf edir — düşünülmüş adaptasiya edən təşkilatlar növbəti mərhələdə lider olacaq.",
      "learn_more": "Ətraflı"
    },
    "search": {
      "title": "İdman Peşəkarlarının Axtarışı",
      "description": "Atletlər, məşqçilər və menecerləri həm performans hədəflərinə, həm də uzunmüddətli vizyona uyğun vəzifələrə yerləşdiririk.",
      "tagline": "Doğru insanlar idmanın gələcəyini formalaşdırır.",
      "learn_more": "Ətraflı"
    },
    "career": {
      "title": "Karyera İnkişafı",
      "description": "İdman peşəkarlarına karyera planlaması, beynəlxalq mobillik və liderlik inkişafı ilə dəstək veririk.",
      "tagline": "İdman karyerası bir səyahətdir — yalnız bir müqavilə deyil.",
      "learn_more": "Ətraflı"
    }
  },
  "who": {
    "title": "Kimlərlə Çalışırıq",
    "organizations": {
      "title": "Təşkilatlar",
      "items": ["Federasiyalar və liqalar", "Klublar və akademiyalar", "Qurumlar və agentliklər", "Ekosistem qurucuları"]
    },
    "individuals": {
      "title": "Fərdlər",
      "items": ["Atletlər", "Məşqçilər", "İdman menecerləri", "Agentlər və kəşfiyyatçılar"]
    }
  },
  "manifesto": {
    "lines": [
      "İdman karyerası da rəqabət qədər strategiya tələb edir.",
      "Doğru insanlar idmanın gələcəyini formalaşdırır.",
      "İdman karyerası bir səyahətdir — yalnız bir müqavilə deyil."
    ]
  },
  "collaboration": {
    "title": "Əməkdaşlığa Açıqıq",
    "description": "İdmanda davamlı böyümə vizyonunu paylaşan federasiyaları, klubları, məşqçiləri, atletləri, menecerləri və ekosistem qurucularını dəvət edirik.",
    "cta": "İdmanın Gələcəyini Birlikdə Formalaşdıraq"
  },
  "footer": {
    "tagline": "SportBridge Group © 2026 · Bütün hüquqlar qorunur",
    "address": "Əsəf Zeynallı 16, 17, Bakı, AZ1000, Azərbaycan",
    "linkedin": "LinkedIn"
  },
  "about": {
    "hero_title": "Haqqımızda",
    "hero_subtitle": "Təşkilatlarla istedadlar arasında uzunmüddətli körpülər qururuq.",
    "story_title": "Hekayəmiz",
    "story_body": "SportBridge Group 2026-cı ildə aydın bir missiya ilə yaradılıb: qlobal idman bazarlarında doğru insanları doğru təşkilatlarla birləşdirmək. Bakı, Azərbaycanda yerləşərək beynəlxalq miqyasda fəaliyyət göstəririk.",
    "mission_title": "Missiyamız",
    "values_title": "Dəyərlərimiz",
    "values": [
      { "title": "Uzunmüddətli düşüncə", "description": "Sürətli yerləşdirmə deyil, davamlı uyğunluğu üstün tuturuq." },
      { "title": "Qlobal əhatə", "description": "Sərhədlər, mədəniyyətlər və idman növləri üzrə fəaliyyət göstəririk." },
      { "title": "İnsan öncelikli", "description": "Karyeralar və təşkilatlar insanlar tərəfindən formalaşdırılır." },
      { "title": "Əməkdaşlıq", "description": "Ən yaxşı strategiyalar ekosistemle birlikdə qurulur." }
    ],
    "team_title": "Komandamız",
    "team_placeholder": "Komanda bioqrafiyaları tezliklə əlavə ediləcək."
  },
  "contact": {
    "hero_title": "Əlaqə Saxlayın",
    "hero_subtitle": "Təşkilatınız və ya karyera hədəfləriniz barədə bizə məlumat verin.",
    "address": "Əsəf Zeynallı 16, 17, Bakı, AZ1000, Azərbaycan",
    "form": {
      "name": "Ad",
      "email": "E-poçt",
      "org": "Təşkilat / Vəzifə (ixtiyari)",
      "message": "Mesaj",
      "submit": "Mesaj Göndər",
      "success": "Mesaj göndərildi! Tezliklə sizinlə əlaqə saxlayacağıq.",
      "error": "Bir xəta baş verdi. Zəhmət olmasa yenidən cəhd edin."
    }
  },
  "services_overview": {
    "hero_title": "Xidmətlərimiz",
    "hero_subtitle": "İdmanda davamlı uğur üçün üç inteqrasiya olunmuş xidmət istiqaməti."
  },
  "consulting_page": {
    "hero_title": "İdman Strateji Konsaltinqi",
    "hero_subtitle": "Qlobal idman bazarları sürətlə inkişaf edir — düşünülmüş adaptasiya edən təşkilatlar növbəti mərhələdə lider olacaq.",
    "for_title": "Kimin Üçün",
    "for_items": ["Federasiyalar və liqalar", "Futbol və idman klubları", "Akademiyalar", "Dövlət qurumları", "İnkişaf agentlikləri"],
    "do_title": "Nə Edirik",
    "do_items": ["Strateji planlaşdırma və idarəetmə", "Beynəlxalq böyümə və tərəfdaşlıqlar", "Təşkilati və liderlik inkişafı"],
    "cta": "Bizimlə Çalışın"
  },
  "search_page": {
    "hero_title": "İdman Peşəkarlarının Axtarışı",
    "hero_subtitle": "Doğru insanlar idmanın gələcəyini formalaşdırır.",
    "for_title": "Kimi Birləşdiririk",
    "for_items": ["Atletlər ↔ Klublar və Akademiyalar", "Məşqçilər ↔ Komandalar və Federasiyalar", "Menecerlər ↔ Dünya üzrə İdman Təşkilatları"],
    "do_title": "Yanaşmamız",
    "do_items": ["Sənədlərin kənarında dərin qiymətləndirmə", "Uzunmüddətli uyğunluq", "Ortaq vizyon və davamlı uğur"],
    "cta": "Bizimlə Çalışın"
  },
  "career_page": {
    "hero_title": "İdman Peşəkarlarının Karyera İnkişafı",
    "hero_subtitle": "İdman karyerası bir səyahətdir — yalnız bir müqavilə deyil.",
    "for_title": "Kimin Üçün",
    "for_items": ["Beynəlxalq köçü araşdıran atletlər", "Yeni fürsətlər axtaran məşqçilər", "Karyera keçidindəki idman menecerləri"],
    "do_title": "Nə Edirik",
    "do_items": ["Karyera planlaması və beynəlxalq mobillik", "Şəxsi mövqeləndirmə və liderlik inkişafı", "Uzunmüddətli karyera davamlılığı"],
    "cta": "Bizimlə Çalışın"
  }
}
```

- [ ] **Step 8: Commit**
```bash
git add i18n/ middleware.ts next.config.ts messages/
git commit -m "feat: set up next-intl with EN and AZ translation files"
```

---

### Task 4: Root layout + app shell

**Files:**
- Delete: `app/page.tsx`, `app/layout.tsx`
- Create: `app/[locale]/layout.tsx`
- Create: `app/[locale]/page.tsx` (placeholder)
- Create: `components/layout/Navbar.tsx` (placeholder)
- Create: `components/layout/Footer.tsx` (placeholder)

- [ ] **Step 1: Delete default files**
```bash
rm app/page.tsx app/layout.tsx
```

- [ ] **Step 2: Create `app/[locale]/layout.tsx`**
```tsx
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'SportBridge Group',
  description: 'An international sports recruitment and advisory firm connecting athletes, coaches, and executives with organizations worldwide.',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Create placeholder `app/[locale]/page.tsx`**
```tsx
export default function HomePage() {
  return <div className="min-h-screen bg-white" />;
}
```

- [ ] **Step 4: Create placeholder `components/layout/Navbar.tsx`**
```tsx
export default function Navbar() {
  return <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-transparent" />;
}
```

- [ ] **Step 5: Create placeholder `components/layout/Footer.tsx`**
```tsx
export default function Footer() {
  return <footer className="bg-navy py-8" />;
}
```

- [ ] **Step 6: Verify**
```bash
npm run dev
```
http://localhost:3000 should redirect to http://localhost:3000/en with no console errors. Kill server.

- [ ] **Step 7: Commit**
```bash
git add app/ components/
git commit -m "feat: locale layout shell with placeholder Navbar and Footer"
```

---

### Task 5: Animation utilities

**Files:**
- Create: `lib/motion.ts`
- Create: `components/ui/AnimatedSection.tsx`

- [ ] **Step 1: Create `lib/motion.ts`**
```ts
import type { Variants } from 'framer-motion';

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};
```

- [ ] **Step 2: Create `components/ui/AnimatedSection.tsx`**
```tsx
'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/motion';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedSection({ children, className, delay = 0 }: AnimatedSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeInUp}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 3: Commit**
```bash
git add lib/motion.ts components/ui/AnimatedSection.tsx
git commit -m "feat: Framer Motion variants and AnimatedSection scroll wrapper"
```

---

### Task 6: Build Navbar

**Files:**
- Modify: `components/layout/Navbar.tsx`

- [ ] **Step 1: Replace `components/layout/Navbar.tsx`**
```tsx
'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 60);
  });

  function toggleLocale() {
    router.replace(pathname, { locale: locale === 'en' ? 'az' : 'en' });
  }

  const linkClass = `text-sm transition-colors duration-300 ${
    scrolled ? 'text-gray-mid hover:text-blue-brand' : 'text-white/80 hover:text-white'
  }`;

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'frosted border-b border-gray-border' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className={`font-display font-bold text-sm tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? 'text-navy' : 'text-white'
            }`}
          >
            SportBridge Group
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className={linkClass}>{t('about')}</Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className={linkClass}>{t('services')}</button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-border rounded-lg shadow-lg py-2">
                  {([
                    { href: '/services/consulting', key: 'consulting' },
                    { href: '/services/search', key: 'search' },
                    { href: '/services/career', key: 'career' },
                  ] as const).map(({ href, key }) => (
                    <Link
                      key={href}
                      href={href}
                      className="block px-4 py-2 text-sm text-gray-mid hover:bg-blue-accent hover:text-blue-brand transition-colors"
                    >
                      {t(key)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/contact" className={linkClass}>{t('contact')}</Link>

            <button
              onClick={toggleLocale}
              className={`flex items-center text-xs font-mono rounded overflow-hidden border transition-colors duration-300 ${
                scrolled ? 'border-gray-border' : 'border-white/30'
              }`}
            >
              <span
                className={`px-3 py-1.5 transition-colors duration-200 ${
                  locale === 'en' ? 'bg-blue-brand text-white' : linkClass
                }`}
              >
                EN
              </span>
              <span
                className={`px-3 py-1.5 transition-colors duration-200 ${
                  locale === 'az' ? 'bg-blue-brand text-white' : linkClass
                }`}
              >
                AZ
              </span>
            </button>
          </div>

          <button
            className={`md:hidden transition-colors duration-300 ${scrolled ? 'text-navy' : 'text-white'}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </motion.nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-navy flex flex-col items-center justify-center gap-8">
          <button
            className="absolute top-5 right-6 text-white text-2xl"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
          {([
            { href: '/', label: 'Home' },
            { href: '/about', label: t('about') },
            { href: '/services', label: t('services') },
            { href: '/contact', label: t('contact') },
          ] as const).map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-white text-2xl font-display font-bold hover:text-blue-bright transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
          <button
            onClick={() => { toggleLocale(); setMobileOpen(false); }}
            className="text-gray-steel font-mono text-sm mt-4"
          >
            Switch to {locale === 'en' ? 'AZ' : 'EN'}
          </button>
        </div>
      )}
    </>
  );
}
```

- [ ] **Step 2: Verify scroll behaviour**
```bash
npm run dev
```
Temporarily add `<div className="h-[200vh]" />` to `app/[locale]/page.tsx`. Open http://localhost:3000/en. Navbar is transparent. Scroll down — it turns frosted glass. Remove the temp div. Kill server.

- [ ] **Step 3: Commit**
```bash
git add components/layout/Navbar.tsx
git commit -m "feat: Navbar with scroll state, language toggle pill, and services dropdown"
```

---

### Task 7: Build Footer

**Files:**
- Modify: `components/layout/Footer.tsx`

- [ ] **Step 1: Replace `components/layout/Footer.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');

  return (
    <footer className="bg-navy text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-8 border-b border-navy-light">
          <span className="font-display font-bold text-sm tracking-widest uppercase">
            SportBridge Group
          </span>
          <nav className="flex flex-wrap gap-6">
            {([
              { href: '/about', key: 'about' },
              { href: '/services', key: 'services' },
              { href: '/contact', key: 'contact' },
            ] as const).map(({ href, key }) => (
              <Link
                key={href}
                href={href}
                className="text-gray-steel text-sm hover:text-white transition-colors"
              >
                {tn(key)}
              </Link>
            ))}
          </nav>
          <a
            href="https://linkedin.com/company/sportbridgegroup"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-steel text-sm hover:text-white transition-colors"
          >
            {t('linkedin')}
          </a>
        </div>
        <div className="pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 text-gray-steel text-xs">
          <span>{t('address')}</span>
          <span>{t('tagline')}</span>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify**
```bash
npm run dev
```
http://localhost:3000/en — dark navy footer at bottom with nav links, address, and tagline. Kill server.

- [ ] **Step 3: Commit**
```bash
git add components/layout/Footer.tsx
git commit -m "feat: Footer with nav links, LinkedIn, address, and copyright"
```

---

### Task 8: Hero section

**Files:**
- Create: `components/sections/Hero.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/Hero.tsx`**
```tsx
'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { fadeInUp, staggerContainer } from '@/lib/motion';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-screen bg-navy flex items-center overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 50%, rgba(26,79,191,0.25) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(46,111,232,0.15) 0%, transparent 60%),
            #0B1120
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-mono text-blue-bright text-xs tracking-widest uppercase mb-6"
          >
            SportBridge Group
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl md:text-7xl font-extrabold text-white leading-[1.05] mb-8"
          >
            {t('headline')}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-gray-steel text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
          >
            {t('subheadline')}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/services"
              className="bg-blue-brand hover:bg-blue-bright text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              {t('cta_services')}
            </Link>
            <Link
              href="/contact"
              className="border border-gray-steel text-gray-border hover:border-white hover:text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200"
            >
              {t('cta_connect')}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent pointer-events-none" />
    </section>
  );
}
```

- [ ] **Step 2: Update `app/[locale]/page.tsx`**
```tsx
import Hero from '@/components/sections/Hero';

export default function HomePage() {
  return (
    <>
      <Hero />
    </>
  );
}
```

- [ ] **Step 3: Verify**
```bash
npm run dev
```
http://localhost:3000/en — full-viewport dark hero with gradient, headline, and two CTAs. Text animates in on load. Kill server.

- [ ] **Step 4: Commit**
```bash
git add components/sections/Hero.tsx app/[locale]/page.tsx
git commit -m "feat: Hero section with gradient mesh and staggered load animation"
```

---

### Task 9: Mission + Services sections

**Files:**
- Create: `components/sections/MissionStrip.tsx`
- Create: `components/sections/ServicesSection.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/MissionStrip.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function MissionStrip() {
  const t = useTranslations('mission');

  return (
    <section className="bg-white py-24 px-6">
      <AnimatedSection className="max-w-4xl mx-auto text-center">
        <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-6">
          Our Mission
        </p>
        <blockquote className="font-display text-2xl md:text-4xl font-bold text-navy italic leading-snug mb-8">
          "{t('quote')}"
        </blockquote>
        <p className="text-gray-steel text-sm tracking-wide">{t('caption')}</p>
      </AnimatedSection>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/ServicesSection.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import AnimatedSection from '@/components/ui/AnimatedSection';

const SERVICE_ICONS = ['🧭', '🔍', '📈'] as const;
const SERVICE_KEYS = ['consulting', 'search', 'career'] as const;
const SERVICE_HREFS = ['/services/consulting', '/services/search', '/services/career'] as const;

export default function ServicesSection() {
  const t = useTranslations('services');

  return (
    <section className="bg-gray-off py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            What We Do
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
            {t('title')}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICE_KEYS.map((key, i) => (
            <AnimatedSection key={key} delay={i * 0.1}>
              <div className="bg-white rounded-xl p-8 h-full flex flex-col border border-gray-border hover:shadow-lg hover:border-l-4 hover:border-l-blue-brand transition-all duration-300 group">
                <span className="text-3xl mb-6">{SERVICE_ICONS[i]}</span>
                <h3 className="font-display text-xl font-bold text-navy mb-4 group-hover:text-blue-brand transition-colors">
                  {t(`${key}.title`)}
                </h3>
                <p className="text-gray-mid text-sm leading-relaxed flex-1 mb-6">
                  {t(`${key}.description`)}
                </p>
                <p className="text-blue-brand text-sm italic font-medium mb-6">
                  "{t(`${key}.tagline`)}"
                </p>
                <Link
                  href={SERVICE_HREFS[i]}
                  className="text-blue-brand text-sm font-semibold hover:text-blue-bright transition-colors mt-auto"
                >
                  {t(`${key}.learn_more`)} →
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Update `app/[locale]/page.tsx`**
```tsx
import Hero from '@/components/sections/Hero';
import MissionStrip from '@/components/sections/MissionStrip';
import ServicesSection from '@/components/sections/ServicesSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <MissionStrip />
      <ServicesSection />
    </>
  );
}
```

- [ ] **Step 4: Verify**
```bash
npm run dev
```
Scroll past hero: mission quote fades in, then three service cards stagger in. Hover a card to verify lift and blue border. Kill server.

- [ ] **Step 5: Commit**
```bash
git add components/sections/MissionStrip.tsx components/sections/ServicesSection.tsx app/[locale]/page.tsx
git commit -m "feat: Mission strip and Services card section on homepage"
```

---

### Task 10: Who We Work With + Manifesto + CTA sections

**Files:**
- Create: `components/sections/WhoWeWorkWith.tsx`
- Create: `components/sections/ManifestoStrip.tsx`
- Create: `components/sections/CollaborationCTA.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/WhoWeWorkWith.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function WhoWeWorkWith() {
  const t = useTranslations('who');
  const orgItems = t.raw('organizations.items') as string[];
  const indItems = t.raw('individuals.items') as string[];

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            Who We Serve
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
            {t('title')}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <AnimatedSection>
            <h3 className="font-display text-xl font-bold text-navy mb-6 pb-3 border-b border-gray-border">
              {t('organizations.title')}
            </h3>
            <ul className="space-y-3">
              {orgItems.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-brand flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h3 className="font-display text-xl font-bold text-navy mb-6 pb-3 border-b border-gray-border">
              {t('individuals.title')}
            </h3>
            <ul className="space-y-3">
              {indItems.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-bright flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/ManifestoStrip.tsx`**
```tsx
'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/motion';

export default function ManifestoStrip() {
  const t = useTranslations('manifesto');
  const lines = t.raw('lines') as string[];

  return (
    <section className="bg-navy py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`font-display font-bold leading-tight mb-8 last:mb-0 ${
              i === 1
                ? 'text-blue-bright text-3xl md:text-5xl'
                : 'text-white text-2xl md:text-4xl'
            }`}
          >
            "{line}"
          </motion.p>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/sections/CollaborationCTA.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function CollaborationCTA() {
  const t = useTranslations('collaboration');

  return (
    <section className="bg-blue-accent py-24 px-6">
      <AnimatedSection className="max-w-3xl mx-auto text-center">
        <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
          Collaboration
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy mb-6">
          {t('title')}
        </h2>
        <p className="text-gray-mid text-lg leading-relaxed mb-12">
          {t('description')}
        </p>
        <Link
          href="/contact"
          className="inline-block bg-blue-brand hover:bg-blue-bright text-white font-semibold px-10 py-5 rounded-lg text-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          {t('cta')} →
        </Link>
      </AnimatedSection>
    </section>
  );
}
```

- [ ] **Step 4: Update `app/[locale]/page.tsx`**
```tsx
import Hero from '@/components/sections/Hero';
import MissionStrip from '@/components/sections/MissionStrip';
import ServicesSection from '@/components/sections/ServicesSection';
import WhoWeWorkWith from '@/components/sections/WhoWeWorkWith';
import ManifestoStrip from '@/components/sections/ManifestoStrip';
import CollaborationCTA from '@/components/sections/CollaborationCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <MissionStrip />
      <ServicesSection />
      <WhoWeWorkWith />
      <ManifestoStrip />
      <CollaborationCTA />
    </>
  );
}
```

- [ ] **Step 5: Verify full homepage**
```bash
npm run dev
```
http://localhost:3000/en — scroll through all 6 sections plus footer. Switch to http://localhost:3000/az to verify Azerbaijani strings load. Kill server.

- [ ] **Step 6: Commit**
```bash
git add components/sections/WhoWeWorkWith.tsx components/sections/ManifestoStrip.tsx components/sections/CollaborationCTA.tsx app/[locale]/page.tsx
git commit -m "feat: complete homepage — Who We Work With, Manifesto, and CTA sections"
```

---

### Task 11: Shared PageHero + About page

**Files:**
- Create: `components/layout/PageHero.tsx`
- Create: `app/[locale]/about/page.tsx`

- [ ] **Step 1: Create `components/layout/PageHero.tsx`**
```tsx
import AnimatedSection from '@/components/ui/AnimatedSection';

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-navy pt-32 pb-20 px-6">
      <AnimatedSection className="max-w-4xl mx-auto">
        <h1 className="font-display text-5xl md:text-6xl font-extrabold text-white mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-steel text-xl leading-relaxed max-w-2xl">{subtitle}</p>
        )}
      </AnimatedSection>
    </section>
  );
}
```

- [ ] **Step 2: Create `app/[locale]/about/page.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function AboutPage() {
  const t = useTranslations('about');
  const tm = useTranslations('mission');
  const values = t.raw('values') as Array<{ title: string; description: string }>;

  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />

      <section className="bg-white py-20 px-6">
        <AnimatedSection className="max-w-3xl mx-auto">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            {t('story_title')}
          </p>
          <p className="text-gray-mid text-lg leading-relaxed">{t('story_body')}</p>
        </AnimatedSection>
      </section>

      <section className="bg-gray-off py-20 px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            {t('mission_title')}
          </p>
          <blockquote className="font-display text-2xl md:text-3xl font-bold text-navy italic leading-snug">
            "{tm('quote')}"
          </blockquote>
        </AnimatedSection>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="font-mono text-blue-brand text-xs tracking-widest uppercase">
              {t('values_title')}
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="border-l-2 border-blue-brand pl-6">
                  <h3 className="font-display text-lg font-bold text-navy mb-2">{value.title}</h3>
                  <p className="text-gray-mid text-sm leading-relaxed">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-blue-bright text-xs tracking-widest uppercase mb-4">
            {t('team_title')}
          </p>
          <p className="text-gray-steel">{t('team_placeholder')}</p>
        </AnimatedSection>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Verify**
```bash
npm run dev
```
http://localhost:3000/en/about — four sections visible: story, mission, values grid, team placeholder. Kill server.

- [ ] **Step 4: Commit**
```bash
git add components/layout/PageHero.tsx app/[locale]/about/
git commit -m "feat: PageHero component and About page"
```

---

### Task 12: Services pages

**Files:**
- Create: `components/sections/ServiceDetail.tsx`
- Create: `app/[locale]/services/page.tsx`
- Create: `app/[locale]/services/consulting/page.tsx`
- Create: `app/[locale]/services/search/page.tsx`
- Create: `app/[locale]/services/career/page.tsx`

- [ ] **Step 1: Create `components/sections/ServiceDetail.tsx`**
```tsx
import { Link } from '@/i18n/navigation';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface ServiceDetailProps {
  tagline: string;
  forTitle: string;
  forItems: string[];
  doTitle: string;
  doItems: string[];
  cta: string;
}

export default function ServiceDetail({
  tagline, forTitle, forItems, doTitle, doItems, cta,
}: ServiceDetailProps) {
  return (
    <>
      <section className="bg-blue-accent py-16 px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <blockquote className="font-display text-2xl md:text-3xl font-bold text-navy italic leading-snug">
            "{tagline}"
          </blockquote>
        </AnimatedSection>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
          <AnimatedSection>
            <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-6">
              {forTitle}
            </p>
            <ul className="space-y-3">
              {forItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-brand flex-shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-6">
              {doTitle}
            </p>
            <ul className="space-y-3">
              {doItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-bright flex-shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-navy py-20 px-6">
        <AnimatedSection className="max-w-xl mx-auto text-center">
          <Link
            href="/contact"
            className="inline-block bg-blue-brand hover:bg-blue-bright text-white font-semibold px-10 py-5 rounded-lg text-lg transition-all duration-200 hover:scale-[1.02]"
          >
            {cta} →
          </Link>
        </AnimatedSection>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create `app/[locale]/services/page.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ServicesSection from '@/components/sections/ServicesSection';

export default function ServicesPage() {
  const t = useTranslations('services_overview');
  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />
      <ServicesSection />
    </>
  );
}
```

- [ ] **Step 3: Create `app/[locale]/services/consulting/page.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ServiceDetail from '@/components/sections/ServiceDetail';

export default function ConsultingPage() {
  const t = useTranslations('consulting_page');
  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />
      <ServiceDetail
        tagline={t('hero_subtitle')}
        forTitle={t('for_title')}
        forItems={t.raw('for_items') as string[]}
        doTitle={t('do_title')}
        doItems={t.raw('do_items') as string[]}
        cta={t('cta')}
      />
    </>
  );
}
```

- [ ] **Step 4: Create `app/[locale]/services/search/page.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ServiceDetail from '@/components/sections/ServiceDetail';

export default function SearchPage() {
  const t = useTranslations('search_page');
  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />
      <ServiceDetail
        tagline={t('hero_subtitle')}
        forTitle={t('for_title')}
        forItems={t.raw('for_items') as string[]}
        doTitle={t('do_title')}
        doItems={t.raw('do_items') as string[]}
        cta={t('cta')}
      />
    </>
  );
}
```

- [ ] **Step 5: Create `app/[locale]/services/career/page.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ServiceDetail from '@/components/sections/ServiceDetail';

export default function CareerPage() {
  const t = useTranslations('career_page');
  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />
      <ServiceDetail
        tagline={t('hero_subtitle')}
        forTitle={t('for_title')}
        forItems={t.raw('for_items') as string[]}
        doTitle={t('do_title')}
        doItems={t.raw('do_items') as string[]}
        cta={t('cta')}
      />
    </>
  );
}
```

- [ ] **Step 6: Verify all services routes**
```bash
npm run dev
```
Navigate to each URL and confirm they render:
- http://localhost:3000/en/services
- http://localhost:3000/en/services/consulting
- http://localhost:3000/en/services/search
- http://localhost:3000/en/services/career

Kill server.

- [ ] **Step 7: Commit**
```bash
git add components/sections/ServiceDetail.tsx app/[locale]/services/
git commit -m "feat: Services overview and three service detail pages"
```

---

### Task 13: Contact API route (TDD)

**Files:**
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `app/api/contact/route.ts`
- Create: `app/api/contact/route.test.ts`

- [ ] **Step 1: Create `vitest.config.ts`**
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
    exclude: ['node_modules', '.next'],
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
});
```

- [ ] **Step 2: Create `vitest.setup.ts`**
```ts
import '@testing-library/jest-dom';
```

- [ ] **Step 3: Add test scripts to `package.json`**

In `package.json`, add to the `"scripts"` object:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 4: Write the failing tests**

Create `app/api/contact/route.test.ts`:
```ts
import { describe, it, expect, vi } from 'vitest';

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: vi.fn().mockResolvedValue({ data: { id: 'test-id' }, error: null }),
    },
  })),
}));

vi.mock('next/server', () => ({
  NextResponse: {
    json: (data: unknown, init?: ResponseInit) =>
      new Response(JSON.stringify(data), {
        ...init,
        headers: { 'content-type': 'application/json' },
      }),
  },
}));

vi.stubEnv('RESEND_API_KEY', 'test-key');
vi.stubEnv('CONTACT_EMAIL', 'test@example.com');

const { POST } = await import('./route');

function makeRequest(body: object) {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/contact', () => {
  it('returns 400 when name is missing', async () => {
    const res = await POST(makeRequest({ email: 'a@b.com', message: 'Hello' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/name/i);
  });

  it('returns 400 when email is missing', async () => {
    const res = await POST(makeRequest({ name: 'Test', message: 'Hello' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/email/i);
  });

  it('returns 400 when message is missing', async () => {
    const res = await POST(makeRequest({ name: 'Test', email: 'a@b.com' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/message/i);
  });

  it('returns 200 when all required fields present', async () => {
    const res = await POST(makeRequest({ name: 'Test User', email: 'user@example.com', message: 'Hello there' }));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
  });

  it('org field is optional — 200 when omitted', async () => {
    const res = await POST(makeRequest({ name: 'Test', email: 'a@b.com', message: 'Hi' }));
    expect(res.status).toBe(200);
  });
});
```

- [ ] **Step 5: Run tests — verify they fail**
```bash
npm test
```
Expected: FAIL — `Cannot find module './route'`

- [ ] **Step 6: Implement `app/api/contact/route.ts`**
```ts
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, message, org } = body as Record<string, string>;

  if (!name?.trim()) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }
  if (!email?.trim()) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }
  if (!message?.trim()) {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: 'SportBridge Contact <onboarding@resend.dev>',
    to: process.env.CONTACT_EMAIL!,
    subject: `New message from ${name}`,
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      ${org ? `<p><strong>Organisation/Role:</strong> ${org}</p>` : ''}
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br/>')}</p>
    `,
  });

  if (error) {
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
```

- [ ] **Step 7: Run tests — verify they pass**
```bash
npm test
```
Expected: 5 tests pass.

- [ ] **Step 8: Commit**
```bash
git add app/api/contact/ vitest.config.ts vitest.setup.ts package.json
git commit -m "feat: contact API route with Resend integration (5 tests passing)"
```

---

### Task 14: Contact page + form

**Files:**
- Create: `components/sections/ContactForm.tsx`
- Create: `app/[locale]/contact/page.tsx`

- [ ] **Step 1: Create `components/sections/ContactForm.tsx`**
```tsx
'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', org: '', message: '' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'w-full bg-white border border-gray-border rounded-lg px-4 py-3 text-navy placeholder-gray-steel focus:outline-none focus:border-blue-brand transition-colors text-sm';
  const labelClass =
    'block font-mono text-xs tracking-widest uppercase text-gray-steel mb-2';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>{t('name')}</label>
          <input
            id="name" name="name" type="text" required
            value={form.name} onChange={handleChange} className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>{t('email')}</label>
          <input
            id="email" name="email" type="email" required
            value={form.email} onChange={handleChange} className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="org" className={labelClass}>{t('org')}</label>
        <input
          id="org" name="org" type="text"
          value={form.org} onChange={handleChange} className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>{t('message')}</label>
        <textarea
          id="message" name="message" required rows={6}
          value={form.message} onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-blue-brand hover:bg-blue-bright disabled:opacity-60 text-white font-semibold py-4 rounded-lg transition-all duration-200 hover:scale-[1.01] disabled:scale-100"
      >
        {status === 'loading' ? '...' : t('submit')}
      </button>

      <AnimatePresence>
        {status === 'success' && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center text-blue-brand font-medium text-sm"
          >
            ✓ {t('success')}
          </motion.p>
        )}
        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center text-red-500 text-sm"
          >
            {t('error')}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
```

- [ ] **Step 2: Create `app/[locale]/contact/page.tsx`**
```tsx
import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ContactForm from '@/components/sections/ContactForm';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function ContactPage() {
  const t = useTranslations('contact');

  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />

      {/* Info strip */}
      <div className="bg-navy-light px-6 py-4">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-8 text-sm text-gray-steel">
          <span>📍 {t('address')}</span>
          <a
            href="https://linkedin.com/company/sportbridgegroup"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            🔗 LinkedIn
          </a>
          <a
            href="https://sportbridgegroup.com"
            className="hover:text-white transition-colors"
          >
            🌐 sportbridgegroup.com
          </a>
        </div>
      </div>

      {/* Form */}
      <section className="bg-gray-off py-20 px-6">
        <AnimatedSection className="max-w-2xl mx-auto">
          <ContactForm />
        </AnimatedSection>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Verify contact page**
```bash
npm run dev
```
Navigate to http://localhost:3000/en/contact. Info strip shows address and links. Form renders below. Fill all fields and submit — success message appears (Resend won't send without a real API key, but the fetch will return an error, which is fine). Kill server.

- [ ] **Step 4: Commit**
```bash
git add components/sections/ContactForm.tsx app/[locale]/contact/
git commit -m "feat: Contact page with stacked layout and animated form feedback"
```

---

### Task 15: Final checks + Vercel deploy

**Files:**
- No new files — verify, build, deploy.

- [ ] **Step 1: Run ESLint**
```bash
npm run lint
```
Fix any reported errors before continuing.

- [ ] **Step 2: Run full test suite**
```bash
npm test
```
Expected: 5 tests pass.

- [ ] **Step 3: Build production bundle**
```bash
npm run build
```
Expected: all pages compile cleanly. Check console — no TypeScript errors, no missing translation key warnings.

- [ ] **Step 4: Smoke-test production build**
```bash
npm run start
```
Navigate manually to each route in both locales:
- http://localhost:3000/en (homepage — scroll through all 6 sections)
- http://localhost:3000/en/about
- http://localhost:3000/en/services
- http://localhost:3000/en/services/consulting
- http://localhost:3000/en/services/search
- http://localhost:3000/en/services/career
- http://localhost:3000/en/contact
- http://localhost:3000/az (repeat key pages)

Kill server.

- [ ] **Step 5: Mobile nav check**

Open http://localhost:3000/en in Chrome DevTools at 375px width. Hamburger icon appears. Open overlay — links and language toggle visible. Tapping a link closes the overlay. Close DevTools.

- [ ] **Step 6: Final commit**
```bash
git add -A
git commit -m "chore: production build verified — lint, tests, all routes pass"
```

- [ ] **Step 7: Deploy to Vercel**
```bash
npx vercel --prod
```
When prompted, create a new project. After deploy completes, go to the Vercel dashboard → Project Settings → Environment Variables and add:
- `RESEND_API_KEY` → get a free key at resend.com
- `CONTACT_EMAIL` → `matinasgarov21@gmail.com`

Then go to Domains → add `sportbridgegroup.com`. Follow Vercel's DNS instructions to point the domain.

- [ ] **Step 8: Trigger a redeploy after setting env vars**
```bash
npx vercel --prod
```
This ensures the contact form uses the real Resend API key. Test the live form with a real submission to confirm the email arrives at matinasgarov21@gmail.com.
