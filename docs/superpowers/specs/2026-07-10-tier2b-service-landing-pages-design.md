# Tier 2b "Service Landing Pages" — Design Spec

**Date:** 2026-07-10
**Approved by:** Dragos (brainstorming session). Scope: all 5 pages at once (option B). Architecture, anatomy, content model per the design message he approved.
**Depends on:** Tier 2a (shipped): `content/work/` registry, `/work` routes, CaseImageSlot/CaseMockup, Cal.com embed pattern in CTA.tsx.

## Goal

Dedicated, conversion-focused landing pages for each of the five services, so paid/outbound/social traffic lands on a single-offer page instead of the homepage. Research basis (verified): dedicated landing pages median ~6.6% conversion vs ~1.1% sitewide for dev shops; message clarity and contextual proof are the levers.

## 1. Routes & architecture

- Five thin route files: `app/mvp/page.tsx`, `app/apps/page.tsx`, `app/saas/page.tsx`, `app/ai/page.tsx`, `app/web3/page.tsx`. Each: `export const metadata` (title, description, canonical, openGraph, twitter) built from its content object, and a default export rendering `<ServiceLanding service={SERVICE} />`.
- Shared template: `components/services/ServiceLanding.tsx` (+ small pieces in the same folder if needed).
- Content: `content/services/types.ts`, five content files (`mvp.ts`, `apps.ts`, `saas.ts`, `ai.ts`, `web3.ts`), `content/services/index.ts` registry (`SERVICES_LANDING` array + `getService(slug)` + module-load guard that each `caseStudySlug`, when set, resolves in `CASE_STUDIES`).
- OG images: one shared generator pattern — `app/mvp/opengraph-image.tsx` etc. would mean 5 near-identical files; instead each route file's metadata sets `openGraph.images` to the EXISTING site-wide OG image (acceptable v1) — EXCEPT if trivial: a single dynamic route is not available for flat slugs, so v1 ships with the site-wide OG image. Revisit if landing pages get heavy social sharing.
- `app/sitemap.ts`: add the five URLs (priority 0.9 — these are conversion pages).
- JSON-LD per page: `Service` (name, description, provider = Buidly Organization, areaServed omitted, offers with priceRange from budget string) + `BreadcrumbList`. No invented ratings.

## 2. ServiceLanding anatomy (top to bottom)

1. **Hero (dark navy, consistent with site)** — eyebrow `SERVICES / <NAME>`; h1 = problem-first headline (the service's existing "problem" copy, e.g. "You need to ship an MVP — fast, without cutting corners later."); subline = solution sentence; chips: budget range + typical timeline; primary CTA button → scrolls to on-page booking section (`#book`); secondary: `hello@buidly.com` mailto.
2. **What you get** — 4 deliverable cards (content-driven), drawn from facts already on the site: fixed scope + quote in 48h, Figma prototype + system diagram, weekly deployable demos, production deploy + runbook/support.
3. **Proof** — when `caseStudySlug` set: compact case-study card (reuses `CaseImageSlot` + metrics from `content/work`) linking to `/work/<slug>`, plus the matched client quote (verbatim, from existing testimonials). For `ai` (no case-study page): a stat card describing the support-agent example ("2k+ tickets/mo handled for a SaaS client") with NO quote and NO link.
4. **Process strip** — condensed horizontal 4 steps (Discovery 1–2 days → Design & architecture 3–5 days → Build 3–8 weeks → Launch & support ongoing), copy verbatim from the existing Process section data.
5. **FAQ** — 4–5 items per service, drafted ONLY from facts already on the site (budget ranges, 48h scope, weekly demos, ownership of the process stages, what happens after launch via "Launch & support"). Rendered as an accessible disclosure list (`<details>/<summary>` — no JS needed). All drafted FAQ answers listed in the content-review checklist.
6. **Booking section** (`id="book"`) — dark band mirroring the homepage CTA: heading, reassurance line ("30 minutes, free, no sales pitch…" verbatim), inline `<Cal>` embed (same `CAL_LINK` constant — move it to `content/site.ts` so CTA.tsx and landing pages share one definition), mailto fallback.

Single conversion goal per page: book the call. No nav distractions added; standard Navbar/Footer retained (consistent brand, and footer was fixed to work from subpages).

## 3. Content model

```ts
type ServiceFAQ = { q: string; a: string };
type ServiceDeliverable = { title: string; detail: string };
type ServiceLandingContent = {
  slug: "mvp" | "apps" | "saas" | "ai" | "web3";
  name: string;                 // "Sprint MVP"
  problem: string;              // hero h1
  solution: string;             // hero subline
  budget: string;               // "€5–12K"
  timeline: string;             // "3–8 weeks" etc. (from Process/Services facts)
  deliverables: ServiceDeliverable[];   // 4
  caseStudySlug?: string;       // "surflux" | "onefinity" | "claynosaurz"
  proofStat?: { value: string; label: string };  // used by ai
  quote?: { text: string; by: string };          // verbatim from testimonials
  faq: ServiceFAQ[];
  metaTitle: string;
  metaDescription: string;
};
```

Service→proof mapping: mvp→(Burnify quote; no case page — use claynosaurz? NO: keep honest: mvp has no matching case page, quote only), apps→(Materia Prima quote, no case page), saas→surflux + Adeniyi quote, web3→onefinity + Lucian quote, ai→proofStat only.
Correction for accuracy: only `saas` and `web3` have real case-study pages; `mvp`/`apps` get quote-only proof sections; `ai` gets stat-only. The proof section renders whatever combination exists — no fabricated links.

## 4. Homepage integration

- `components/Services.tsx`: each service card's "Scope this work" button repoints from `#cta` to its landing page (`/mvp`, `/apps`, `/saas`, `/ai`, `/web3`) — label unchanged.
- Footer "Services" column items repoint from `/#services` to the five landing pages.

## 5. Verification

- Build green; 5 new static routes; sitemap has 10 URLs total.
- No `href="#"`; every landing CTA scrolls to on-page `#book`; Cal embed renders on each page.
- Browser pass: one page in full + spot-check the rest; keyboard pass over `<details>` FAQ.
- All drafted copy (hero sublines, deliverables, FAQ answers) appended to `docs/superpowers/specs/tier2b-CONTENT-REVIEW.md`.

## Out of scope
About/Team/Journal, scroll motion, per-landing OG images, paid-traffic/analytics config beyond existing Vercel Analytics.
