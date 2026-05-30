# Qema Tech Agency Website & Mini-CRM

A premium bilingual (Arabic/English) agency website and admin CRM for **Qema Tech** (قيمة تك) — an Egyptian digital marketing agency.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/qema-tech run dev` — run the frontend (port 21637)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Wouter routing + Framer Motion + Tailwind CSS v4
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Auth: JWT (jsonwebtoken) — single admin password via `ADMIN_PASSWORD` env var
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for all API contracts
- `lib/db/src/schema/` — DB schema files (projects, blog_categories, blog_posts, leads, settings)
- `artifacts/api-server/src/routes/` — Express route handlers per domain
- `artifacts/api-server/src/middlewares/auth.ts` — JWT auth middleware
- `artifacts/qema-tech/src/` — React frontend
- `artifacts/qema-tech/src/pages/` — Public + Admin pages
- `artifacts/qema-tech/src/contexts/` — LanguageContext (i18n)
- `artifacts/qema-tech/src/lib/auth.ts` — Admin token helpers

## Architecture decisions

- **Contract-first**: OpenAPI spec defines everything, Orval generates React Query hooks + Zod schemas
- **Single admin**: JWT-based auth with a password from `ADMIN_PASSWORD` env var (default: `qema2024admin`)
- **Bilingual**: LanguageContext with localStorage persistence; dir=rtl for Arabic (default), dir=ltr for English
- **Dark mode only**: Brand colors — Electric Violet (#6C63FF), Coral Red (#FF6B6B), Vivid Yellow (#FFD93D)
- **DB schema**: No UUIDs — serial integer PKs for simplicity; settings table uses a fixed `main` row

## Product

- **Public site**: Landing page with hero, services, portfolio preview, stats, testimonials, blog preview, contact CTA
- **Portfolio page**: Filterable grid by category with project detail pages
- **Blog**: Paginated article listing with category filter and full article view
- **Contact form**: Saves leads directly to DB; WhatsApp CTA
- **Admin CRM**: Dashboard stats, project/blog CRUD, leads management with status tracking, site settings

## User preferences

- No emojis in the UI — Lucide icons only
- Dark mode only — no light mode toggle
- Zero placeholder boxes — real Unsplash images throughout
- RTL Arabic as default language

## Gotchas

- `ADMIN_PASSWORD` env var controls admin login (default: `qema2024admin`) — change for production
- `JWT_SECRET` env var should be set to a strong secret in production
- Blog post and project content stored as plain text (not Tiptap JSON) for simplicity
- Settings table has a single row with id='main'; always upserted, never deleted

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
