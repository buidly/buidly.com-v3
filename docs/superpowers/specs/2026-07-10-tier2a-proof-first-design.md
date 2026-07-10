# Tier 2a "Proof First" — Design Spec

**Date:** 2026-07-10
**Scope decision:** Case-study routes + TrustBar real logos + contextual social proof on the homepage. Service landing pages, About/Team/Journal, and scroll motion are explicitly out of scope (Tier 2b+).
**Approved by:** Dragos (brainstorming session, 2026-07-10). Layout choice: editorial long-scroll (option A). Architecture choice: single template + typed content files (option A). Content authorship: Claude drafts, Dragos reviews (option A). Logos: ship the 8 existing SVGs, slots for the missing 4 (option A).

## Goal

Turn the three homepage case-study cards into full, shareable proof pages, replace the text-only client marquee with real logos, and move social proof next to the claims it supports. Rationale (deep-research, verified): trust-validation elements and named-client proof are the highest-leverage conversion levers for a dev shop; every future asset (landing pages, LinkedIn posts) links back to these pages.

## 1. Routes & architecture

- `app/work/[slug]/page.tsx` — the single case-study template. `generateStaticParams` over the content registry (all pages static). `generateMetadata` per project (title, description, canonical).
- `app/work/[slug]/opengraph-image.tsx` — per-project OG card generated with `next/og` from the same content object (project title, client, top metric), matching the site-wide OG style (navy gradient, blue accent).
- `app/work/page.tsx` — index: intro header + grid of the three studies (client, tagline, metrics, link). No filters until there are ~10+ studies.
- `content/work/types.ts` — the `CaseStudy` type.
- `content/work/surflux.ts`, `onefinity.ts`, `claynosaurz.ts` — one typed object per project.
- `content/work/index.ts` — registry: ordered array + `getCaseStudy(slug)`.
- `components/work/` — template pieces: `CaseHero`, `MetricStrip`, `StorySection`, `QuoteBand`, `NextProject`. All reuse the existing design system (globals.css classes, tick-frames, blueprint grids, inline-style idiom). No new CSS framework.

### CaseStudy content model

```ts
type CaseImage = { src?: string; alt: string; aspect: "16/9" | "4/3" | "9/16"; mockFallback: "dashboard" | "bridge" | "mobile" };
type CaseStudy = {
  slug: string;
  client: string;            // "Mysten Labs / Sui"
  title: string;             // "The data layer for Sui."
  tagline: string;
  sector: string[];          // ["Web3", "Infrastructure"]
  stack: string[];           // ["Rust", "gRPC", ...]
  timeline: string;          // "11 weeks to production"
  metrics: { value: string; label: string }[];   // exactly 3
  heroImage: CaseImage;
  sections: { heading: string; body: string; image?: CaseImage }[]; // 3-5 sections
  quote: { text: string; by: string; role: string };
  next: string;              // slug of next project (circular)
};
```

## 2. Page layout (editorial long-scroll — approved wireframe A)

1. **Dark hero** — navy gradient (same as CTA section), client eyebrow, display title, tagline, 3 metric chips, sector/stack chips.
2. **Full-width hero image slot** below the hero.
3. **Story sections** — alternating text/image (left/right swap per section): The problem → Constraints → Architecture & approach → Outcome. 400–800 words total per project.
4. **Quote band** — full-width tinted band with the client quote (reuses testimonial styling).
5. **Next-project footer** — link card to the next study + "Book a call" CTA.

## 3. Image slots with graceful fallback

- Real screenshots land later in `public/assets/work/<slug>/` (e.g. `hero.png`, `section-2.png`).
- `CaseImage.src` is optional. When absent, the template renders the existing stylized `CaseMockup` (type from `mockFallback`) inside the same aspect-ratio frame, so pages never look broken.
- Activating a real screenshot = set `src` in the content file. One line per image. `CaseMockup` must therefore be exported/reusable from its current location in `CaseStudies.tsx` (extract to `components/work/CaseMockup.tsx` and re-import in `CaseStudies.tsx`).

## 4. TrustBar real logos

- Replace text marquee items with the 8 SVGs in `public/assets/partners/`: MultiversX (mmvx), xPortal, OneFinity, Materia Prima, Umbrella, OneDex, xExchange, Midas.
- Monochrome/desaturated treatment consistent with current design (CSS filter or opacity), same 40s marquee animation, logos sized to a uniform cap height (~24-28px), `alt` text per client.
- A commented registry in the TrustBar lists the 4 missing logos (Mysten Labs, Claynosaurz, Gameloft, Boogas) with the expected file path, so adding one later is file-drop + uncomment.

## 5. Contextual social proof (homepage)

a. **Services section** — under each service's detail panel, a one-line client quote + name matched to that service:
   - Sprint MVP → Petru, Burnify
   - Custom Apps → Florian Pfab, Materia Prima
   - SaaS & Platform → Adeniyi, Mysten Labs
   - AI Integration → (no matching quote; omit rather than fake one)
   - Web3 → Lucian Mincu, OneFinity/MultiversX
b. **CTA section** — one short de-risking quote next to the booking card: Nypam (Claynosaurz), "The kind of best-kept-secret team I want all to myself."
c. **Homepage case cards** — restore "Read case study →" per card, pointing to `/work/<slug>`; restore "See all 25+ projects" as "See all projects" → `/work`. (Both were removed in Tier 1 because the targets didn't exist.)

## 6. Content & review flow

- Claude drafts all case-study copy from existing homepage copy + public information about Surflux/Sui, OneFinity, and the Claynosaurz Popkins drop.
- Every claim not already on the homepage is listed in `docs/superpowers/specs/tier2a-CONTENT-REVIEW.md` as a checklist for Dragos to verify before production push.
- Quotes are reused verbatim from the existing testimonials — no new quotes invented.

## 7. SEO

- `app/sitemap.ts` gains `/work` + the 3 slugs.
- Each case page renders `Article` + `BreadcrumbList` JSON-LD from the content object.
- Navbar keeps `#work` anchor (homepage section remains the showcase); footer "Work" column items repoint from `#work` to the real routes.

## 8. Error handling & edge cases

- Unknown slug → `notFound()` (Next 404).
- Content registry is the single source of truth; `next` links validated at build time by a type-level check (registry keys).
- Images: fixed aspect-ratio containers prevent layout shift whether mock or real image renders; real images use `next/image` with `fill`.

## 9. Verification

- `npm run build` green; all 5 new URLs (`/work`, 3 slugs, per-slug OG images) present in build output.
- Link check: no `href="#"` anywhere; homepage → case pages → next-project chain navigates.
- Visual pass in browser (dev server + screenshots) for one case page and the new TrustBar.
- Reduced-motion and keyboard checks on new interactive elements.
