# Context & Mission

You are an Expert Full-Stack Developer specializing in Next.js 15 (App Router), React 19, Tailwind CSS v4, and Supabase.

Your mission is to build a premium, production-ready **Agency Website & Mini-CRM** for **Qema Tech** (قيمة تك) — an Egyptian digital marketing agency. The site must position Qema Tech as a top-tier, bold, and modern tech agency that attracts high-value clients.

**Live reference:** https://qema-tech.com (current WordPress site — rebuild and upgrade this)

The quality must be absolutely flawless. No placeholder content, no grey boxes, no emojis in the UI. Every section must feel alive and professional.

---

# Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Database & Auth | Supabase (PostgreSQL + Supabase Auth) |
| Styling | Tailwind CSS v4 |
| Components | Shadcn UI |
| Animations | Framer Motion |
| Icons | Lucide React (NO emojis anywhere) |
| i18n | next-intl (Arabic + English, RTL/LTR switching) |
| Rich Text | Tiptap |
| Deployment | Vercel |

---

# Bilingual (i18n) Requirements — CRITICAL

- Use **next-intl** for full Arabic/English support.
- Arabic = RTL (`dir="rtl"`), English = LTR (`dir="ltr"`).
- Language switcher in the navbar — toggles instantly without page reload.
- All content (nav, sections, forms, buttons, errors) must have Arabic and English translations in `messages/ar.json` and `messages/en.json`.
- Default language: Arabic.
- URL structure: `/ar/...` and `/en/...`.
- All date formatting respects locale (Arabic numerals for AR, standard for EN).

---

# Brand & Design System — Colorful & Bold

Qema Tech brand is bold, energetic, and modern. The design must feel like a top-tier global tech agency.

```css
/* Design Tokens */
--color-primary:       #6C63FF;   /* Electric violet — main brand */
--color-primary-dark:  #4B44CC;   /* Hover states */
--color-secondary:     #FF6B6B;   /* Coral red — accents & CTAs */
--color-accent:        #FFD93D;   /* Vivid yellow — highlights */
--color-accent-green:  #6BCB77;   /* Success states */
--color-bg:            #0A0A0F;   /* Near-black — main background */
--color-surface:       #13131A;   /* Cards & panels */
--color-surface-2:     #1E1E2E;   /* Elevated surfaces */
--color-border:        #2A2A3E;   /* Subtle borders */
--color-text:          #F0F0FF;   /* Primary text */
--color-text-muted:    #8888AA;   /* Secondary text */

/* Gradients */
--gradient-brand: linear-gradient(135deg, #6C63FF 0%, #FF6B6B 50%, #FFD93D 100%);
--gradient-card:  linear-gradient(135deg, #13131A, #1E1E2E);
--gradient-hero:  radial-gradient(ellipse at top, #2A1F6E 0%, #0A0A0F 60%);
```

**Design rules:**
- Dark mode ONLY — deep near-black background with vibrant color pops.
- Use `--gradient-brand` on hero headlines, CTA buttons, section accents, and logo.
- Cards use glassmorphism: `background: rgba(255,255,255,0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.08);`
- Animated gradient border on hover for cards.
- Typography: **Space Grotesk** (EN headings) + **Noto Sans Arabic** (AR text) via Google Fonts.
- Framer Motion: staggered fade-up animations on scroll for all sections.
- Lucide React icons throughout — zero emojis.
- Real Unsplash images via direct URLs — zero grey placeholders anywhere.

---

# Site Structure & Routes

```
/ (ar)          — Arabic Landing Page
/en             — English Landing Page
/ar/portfolio   — Portfolio grid (public)
/en/portfolio   — Portfolio grid (public)
/ar/portfolio/[slug] — Single project (public)
/en/portfolio/[slug] — Single project (public)
/ar/blog        — Blog index (public, SSG/ISR)
/en/blog        — Blog index (public, SSG/ISR)
/ar/blog/[slug] — Single article (public, SSG/ISR)
/en/blog/[slug] — Single article (public, SSG/ISR)
/ar/contact     — Contact/inquiry page
/en/contact     — Contact/inquiry page
/admin          — Admin dashboard (protected, Supabase Auth)
/admin/portfolio — Manage projects
/admin/blog     — Manage articles
/admin/leads    — View & manage inquiries
/admin/settings — Site settings
```

---

# Public Pages

## 1. Landing Page (الصفحة الرئيسية / Home)

**Hero Section:**
- Full-viewport height.
- Headline with animated gradient text: "نبنع مشاريع رقمية تبيع" / "We Build Digital Products That Sell"
- Subheadline describing Qema Tech's value proposition.
- Two CTAs: "ابدأ مشروعك" (primary gradient button) + "شوف شغلنا" (ghost button → portfolio).
- Animated background: subtle moving gradient mesh using CSS + Framer Motion.
- Real Unsplash hero image with dark overlay.
- Floating stat badges (animated counter on scroll): +150 عميل راضي / +200 مشروع / 5x نمو / 3+ سنوات.

**Services Section:**
- Title: "خدماتنا" / "Our Services"
- 6 service cards with glassmorphism style:
  1. تصميم المواقع / Web Design
  2. المتاجر الإلكترونية / E-Commerce
  3. تسويق السوشيال ميديا / Social Media Marketing
  4. إعلانات مدفوعة / Paid Ads (Meta & Google)
  5. جرافيك ديزين / Graphic Design
  6. الأنظمة الإدارية / ERP & Business Systems
- Each card: Lucide icon, gradient accent line on top, hover animation (scale + glow).

**Portfolio Preview Section:**
- Title: "من شغلنا" / "Our Work"
- Fetch latest 6 projects from Supabase `projects` table (ISR, revalidate: 3600).
- Masonry or alternating grid layout.
- Each card: project image (Unsplash), title (AR+EN), category tag, hover overlay with "عرض المشروع" button.
- "شوف كل الأعمال" button → `/portfolio`.

**Why Qema Tech Section:**
- 4 differentiators with animated Lucide icons:
  1. نتائج قابلة للقياس / Measurable Results
  2. فريق متخصص / Expert Team
  3. أسعار مرنة / Flexible Pricing
  4. دعم مستمر / Ongoing Support
- Split layout: text right, animated visual left (CSS animated cards stack).

**Stats Section:**
- Full-width gradient background (`--gradient-brand`).
- 4 animated counters: +150 Client / +200 Projects / 97% Satisfaction / 5x Average Growth.
- Framer Motion count-up animation triggered on scroll.

**Testimonials Section:**
- Framer Motion infinite horizontal scroll carousel (auto-playing).
- 6 testimonial cards: client name, company, quote (AR), star rating (Lucide Star icons).
- Glassmorphism cards on dark background.

**Blog Preview Section:**
- Fetch latest 3 published articles from Supabase `blog_posts` (ISR).
- Cards with cover image, title, excerpt, date, read time.
- "اقرأ المزيد" / "Read More" → `/blog`.

**CTA Section:**
- Bold full-width section with gradient background.
- Headline: "جاهز تبدأ مشروعك؟" / "Ready to Start Your Project?"
- WhatsApp CTA button + contact form link.

**Footer:**
- Logo + tagline.
- Links: الرئيسية، خدماتنا، أعمالنا، المدونة، تواصل معنا.
- Social icons (Lucide): Instagram, Facebook, WhatsApp, LinkedIn.
- Copyright in both languages.
- Language switcher.

## 2. Portfolio Page (`/portfolio`)

- Filterable grid by service category (All / Web / E-Commerce / Marketing / Design / Systems).
- Filter tabs with animated underline indicator.
- Each project card: cover image, title, category badge, tech stack tags, brief description.
- Click → `/portfolio/[slug]` single project page.

**Single Project Page (`/portfolio/[slug]`):**
- Hero: full-width project cover image.
- Project details: client, category, duration, technologies used.
- Rich description (rendered from Tiptap JSON).
- Results/impact section: measurable outcomes with animated numbers.
- Gallery: image grid from project.
- CTA: "هل تريد مشروعاً مشابهاً؟" → contact form.
- Next/Previous project navigation.

## 3. Blog Page (`/blog`)

- SSG with ISR (revalidate: 1800).
- Paginated grid of articles (9 per page).
- Category filter tabs.
- Each card: cover image, category, title, excerpt, author, date, read time estimate.
- Arabic SEO meta tags + Open Graph + JSON-LD.

**Single Article (`/blog/[slug]`):**
- Full article rendered from Tiptap rich text.
- Author info, publish date, read time.
- Table of contents (auto-generated from headings).
- Related articles (same category, 3 cards).
- Social share buttons (Lucide icons).
- Arabic structured data (JSON-LD Article schema).

## 4. Contact Page (`/contact`)

- Split layout: form (right/AR) + info panel (left).
- Form fields: الاسم / Name, البريد الإلكتروني / Email, رقم الهاتف / Phone, الخدمة المطلوبة / Service (select), تفاصيل المشروع / Project Details (textarea).
- Saves to Supabase `leads` table on submit.
- Success message + WhatsApp redirect option.
- Direct WhatsApp button alongside form.
- Framer Motion form field animations.

---

# Admin Dashboard (`/admin`)

Protected by Supabase Auth — email/password, single admin account (Qema Tech owner).
Redirect unauthenticated users to `/admin/login`.

**Admin Layout:**
- Sidebar navigation (collapsible on mobile).
- Dark theme matching brand.
- Notifications bell (unread leads count).

**Dashboard Overview (`/admin`):**
- Stats widgets: Total Projects, Published Articles, New Leads (this week), Total Leads.
- Recent leads table (last 5).
- Quick action buttons: "Add Project", "New Article", "View Leads".

**Portfolio Management (`/admin/portfolio`):**
- Table of all projects with columns: Cover, Title (AR+EN), Category, Status, Created At, Actions.
- Actions: Edit, Toggle Publish, Delete.
- "Add New Project" form:
  - Title AR + Title EN
  - Slug (auto-generated from EN title, editable)
  - Category (select)
  - Cover image upload → Supabase Storage
  - Gallery images upload (multiple)
  - Technologies used (tag input)
  - Client name, Project duration
  - Description AR (Tiptap RTL)
  - Description EN (Tiptap LTR)
  - Results/impact metrics (repeatable fields: label + value)
  - Published toggle

**Blog Management (`/admin/blog`):**
- Table: Cover, Title, Category, Status, Published At, Actions.
- "New Article" form:
  - Title AR + Title EN
  - Slug (auto-generated, editable)
  - Category (select or create)
  - Cover image upload → Supabase Storage
  - Excerpt AR + Excerpt EN
  - Content AR (Tiptap, RTL configured)
  - Content EN (Tiptap, LTR)
  - SEO: meta title, meta description (both languages)
  - Published toggle + publish date

**Leads Management (`/admin/leads`):**
- Table: Name, Email, Phone, Service, Date, Status, Actions.
- Status options: New / In Progress / Converted / Closed — color-coded badges.
- Click row → lead detail modal with full message.
- "Reply on WhatsApp" button (pre-filled message).
- Filter by status, service, date range.
- Export to CSV button.

**Settings (`/admin/settings`):**
- Update contact info (phone, email, social links).
- Update hero section content.
- Update stats numbers.

---

# Supabase Schema (Complete SQL Migrations)

```sql
-- Projects (Portfolio)
create table projects (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null,
  title_en text not null,
  slug text unique not null,
  category text not null, -- 'web' | 'ecommerce' | 'marketing' | 'design' | 'systems'
  cover_image text,        -- Supabase Storage URL
  gallery jsonb,           -- array of image URLs
  technologies jsonb,      -- array of strings
  client_name text,
  duration text,
  description_ar jsonb,    -- Tiptap JSON
  description_en jsonb,    -- Tiptap JSON
  results jsonb,           -- [{label_ar, label_en, value}]
  published boolean default false,
  display_order int default 0,
  created_at timestamptz default now()
);

-- Blog Posts
create table blog_posts (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null,
  title_en text not null,
  slug text unique not null,
  category_id uuid references blog_categories(id),
  cover_image text,
  excerpt_ar text,
  excerpt_en text,
  content_ar jsonb,        -- Tiptap JSON
  content_en jsonb,        -- Tiptap JSON
  meta_title_ar text,
  meta_title_en text,
  meta_description_ar text,
  meta_description_en text,
  published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now()
);

-- Blog Categories
create table blog_categories (
  id uuid primary key default gen_random_uuid(),
  name_ar text not null,
  name_en text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

-- Leads (Contact Form Submissions)
create table leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text not null,
  service text,
  message text,
  status text default 'new', -- 'new' | 'in_progress' | 'converted' | 'closed'
  created_at timestamptz default now()
);

-- Site Settings
create table settings (
  key text primary key,
  value jsonb,
  updated_at timestamptz default now()
);
```

**RLS Policies:**
- `projects`: Public SELECT where published = true. Authenticated admin: full access.
- `blog_posts`: Public SELECT where published = true. Authenticated admin: full access.
- `blog_categories`: Public SELECT. Authenticated admin: full access.
- `leads`: Public INSERT only. Authenticated admin: SELECT, UPDATE.
- `settings`: Public SELECT. Authenticated admin: full access.

---

# SEO Requirements

- Arabic `<meta>` tags on all public pages.
- Open Graph tags (title, description, image) for AR and EN.
- JSON-LD structured data:
  - `Organization` on homepage.
  - `Article` on blog posts.
  - `CreativeWork` on portfolio projects.
- `sitemap.xml` auto-generated with all public routes (both languages).
- `robots.txt` configured.
- Dynamic metadata using Next.js 15 `generateMetadata()` for all pages.
- Canonical URLs per language.

---

# Performance Requirements

- All public pages: Lighthouse score > 90 on mobile.
- Portfolio and Blog use ISR (revalidate: 3600 and 1800 respectively).
- Images: Next.js `<Image>` component with proper `sizes` and `priority` on hero.
- Fonts: preloaded via `next/font/google`.
- No layout shift (CLS = 0) — all image dimensions specified.

---

# First Task — Project Bootstrap

1. Create Next.js 15 project: `npx create-next-app@latest qema-tech --typescript --tailwind --app --src-dir`
2. Install dependencies:
   ```bash
   npm install @supabase/supabase-js @supabase/ssr next-intl framer-motion lucide-react
   npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-text-align @tiptap/extension-rtl
   npm install @shadcn/ui class-variance-authority clsx tailwind-merge
   npm install date-fns papaparse
   ```
3. Configure Supabase client (`src/lib/supabase/`) with server and browser clients.
4. Configure next-intl with `messages/ar.json` and `messages/en.json` — all UI strings in both languages.
5. Set up middleware for i18n routing and Supabase auth session.
6. Configure Tailwind v4 with the full design token system (CSS variables).
7. Set up Google Fonts: Space Grotesk + Noto Sans Arabic via `next/font/google`.
8. Create base layouts:
   - `(public)/layout.tsx` — with Navbar (language switcher, links) and Footer.
   - `(admin)/layout.tsx` — with Sidebar and auth guard.
9. Run all Supabase SQL migrations.
10. Create Supabase Storage bucket `media` with public access for images.
11. Implement RLS policies for all tables.
12. Build the complete Landing Page with all sections listed above using real Unsplash image URLs.

**CRITICAL RULES:**
- Zero emojis anywhere in the UI — Lucide React icons only.
- Zero grey placeholder boxes — real Unsplash images everywhere via direct URLs.
- All text in both Arabic and English via next-intl.
- Dark theme only — no light mode.
- Every component production-ready, no TODO comments, no stubs.
