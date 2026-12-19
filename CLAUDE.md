# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Use `npm` (the repo has `package-lock.json`).

```bash
npm install          # install dependencies
npm run dev          # start Next.js dev server
npm run build        # production build
npm run lint         # ESLint
npm run format       # Prettier
```

No automated test suite exists. Before committing, run `npm run lint && npm run build` and verify key routes in the dev server.

## Architecture

This is a **Next.js 15 App Router** site (React 19, TypeScript). It was migrated from TanStack Start — ignore the stale `AGENTS.md` which still references the old `src/` layout.

### Directory layout

- `app/` — routes. English lives at the root (`/services`), Arabic under `app/[lang]` (`/ar/services`). Each `page.tsx` is three lines that hand its page component to `lib/pages.tsx` (metadata + JSON-LD).
- `app/api/contact/route.ts` — lead endpoint for the `LeadWizard` (size → challenges → focus → contact); validates with zod, creates the lead in the Idrak CRM (`lib/crm-lead.ts`, source `Website`, with the visitor's landing page / referrer / utm / gclid from `lib/attribution.ts`) and emails `SITE.email` through Resend (`RESEND_API_KEY`, sender `website@omanai.tech`). On `/contact` the wizard runs without the WhatsApp handoff (`plain` prop).
- `/portfolio` — the video portfolio (`components/site/pages/PortfolioPage.tsx`, data in `lib/videos.ts`: table `site_videos`, files on Cloudflare R2 at media.zakeri.dev; admin at `/admin/videos`). Industry tabs, sample codes (`/portfolio/C81`, `lib/portfolio-sample.tsx`) and the public list `/api/portfolio`. See README.
- `app/api/chat/route.ts` — the on-site AI assistant (`components/site/AiAgent.tsx`). Streams from Vercel AI Gateway (`AI_GATEWAY_API_KEY`, model `google/gemini-2.5-flash`); its knowledge is built from `lib/content`, so it only knows what the site says.
- `components/site/pages/` — one client component per page (Home, Services, Products, Work, About, HowWeWork, Contact).
- `components/site/blocks.tsx` — shared building blocks (Section, SectionHeading, Cta, Advantage, Flow, Steps, Faq, Visual, Split, FinalCta, PageHero, ProductsBanner). Build new sections from these.
- `components/ui/` — shadcn/ui primitives; do not edit these unless upgrading
- `lib/content/*.ts` — all page copy, one module per page, each exporting `{ en, ar }`. `ar` is typed as `typeof en`, so a missing Arabic string is a type error.
- `lib/projects.ts` — Selected Work projects; `FEATURED_NAMES` picks the six shown on the homepage.
- `lib/images.ts` + `assets/` — statically imported visuals (cropped from the IDRAK presentation) and project screenshots.
- `lib/seo.tsx` — per-page titles/descriptions, hreflang, JSON-LD builders.

### i18n

Two languages: `en` (default, no prefix) and `ar` (RTL, `/ar/...`). Farsi was retired; `/fa/*` 301s to English in `next.config.ts`, alongside `/pricing → /how-we-work` `/case-study`, `/selected-work → /work`, `/insights → /articles` and `/careers`, `/jobs` → job.omanai.tech. Money pages (`/services|products|industries|work/<slug>`) come from `lib/content/detail/*` through one template (`components/site/pages/DetailPage.tsx`, routes via `lib/detail-routes.tsx`), following Sajjad's SEO architecture (Nov 2026). In components: `const c = useCopy(HOME)` returns the current language's copy; `useI18n()` gives `lang`, `dir`, `setLang`.

### Styling & motion

Tailwind CSS v4, dark theme defined in `app/globals.css` (page navy `#070b1a` matches the generated visuals in `assets/images`; brand tokens `ink`, `cyan`, `blue`, `violet`; utilities `bg-brand`, `gradient-text`, `card-surface`, `float-mask`, `hero-glow`). Animation is GSAP (`components/site/motion.tsx`: ScrollTrigger, SplitText, `useGSAP`, `useMagnetic`). Any element with `data-reveal` (or the `<Reveal>` block) fades up on scroll via the site-wide `RevealController`; it only starts hidden once the inline script has added `html.js`. `CircuitCanvas` is the animated circuit background behind every page. Fonts via `next/font`: Plus Jakarta Sans (display), Inter (body), IBM Plex Sans Arabic (all Arabic text).

### Analytics

`lib/track.ts` sends conversion events (`contact_form_started`, `contact_form_submitted` with `interest_type`, `whatsapp|email|phone_contact_clicked`) to gtag/dataLayer. GA4 loads only when `NEXT_PUBLIC_GA_ID` is set, Google Tag Manager always loads (default `GTM-TNP33NWP`; `NEXT_PUBLIC_GTM_ID` overrides, `off` disables). Also pushed: `generate_lead` and `portfolio_video_play`.

### Site config

`lib/site.ts` holds the brand name, legal entity, phone, email and `whatsappUrl(lang)` (prefilled greeting). Import from there rather than hard-coding values.

### Path alias

Use `@/` to import from the project root (e.g. `@/lib/site`, `@/components/ui/button`).

## Routing and static rendering (Nov 2026)

- English pages live in `app/(site)/`, Arabic in `app/[lang]/`. Both are root layouts that render `components/site/SiteShell.tsx`. Editable data (page copy, redirects, key images, articles) lives in the CRM Supabase (`site_content`, `site_articles`; see `lib/content/live.ts`, `middleware.ts`, `lib/articles.ts`) and is edited at admin.omanai.tech; there is no Keystatic. Unmatched URLs render `app/global-not-found.tsx` (`experimental.globalNotFound`).
- A new page needs a route file in both `(site)` and `[lang]`.
- Never call `headers()` or `cookies()` in a layout or in SiteShell: it makes every page dynamic again (no CDN cache, ~1 s TTFB).
