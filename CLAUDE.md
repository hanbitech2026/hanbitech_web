# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Environment Setup

Requires `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=<supabase project url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase anon key>
```

## Architecture

**Stack:** Next.js (App Router) + React 19 + TypeScript + Tailwind CSS 4 + Supabase

This is a B2B product catalog and inquiry management website for HANBI System (한비시스템), a Korean industrial fastener/automation company.

### App Router Structure

- `/` — Home page with featured product carousel (fetched from Supabase)
- `/products/[id]` — Product detail pages
- `/category/[id]` — Category browsing
- `/brands/[brand_id]` — Brand pages
- `/quote` & `/quote/write` — Quote request forms (password-protected viewing)
- `/as` & `/as/write` — A/S (after-sales service) request forms
- `/materials` — Resource library (PDFs: catalogs, manuals, drawings)
- `/admin` & `/admin/edit/[id]` — Admin panel for product/content management
- `/about` — Company information

### Key Patterns

- **Data layer:** All data fetched directly from Supabase (no separate API layer). Supabase client is configured in `lib/supabase.ts`.
- **Navigation:** `app/Sidebar.tsx` renders the hierarchical category sidebar (2-level system).
- **Rich text:** `components/TiptapEditor.tsx` is used in admin for product descriptions — supports tables, images, links, YouTube embeds, text alignment.
- **Auth:** Supabase Auth Helpers for Next.js; admin routes are protected.
- **Styling:** Tailwind CSS 4 utility classes throughout; global styles in `app/globals.css`.
- **Path alias:** `@/*` maps to the project root (configured in `tsconfig.json`).

