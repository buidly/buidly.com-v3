# Buidly v3 — 10x Improvement Roadmap

Based on: (a) a 106-agent deep-research pass over 24 sources with adversarial fact-checking
(17 claims survived, 8 refuted), and (b) a full audit of this codebase. Research data:
verified conversion baselines for dev shops are ~1.1% sitewide; dedicated landing pages
median 6.6% (Unbounce, 41k pages); trust-validation elements and above-the-fold clarity are
the documented highest-leverage levers; Awwwards/Humaan define the motion craft benchmark.

## Tier 1 — Fix what's silently broken (this plan is executable: see `docs/superpowers/plans/2026-07-10-tier1-trust-plumbing.md`)

1. Self-hosted fonts via `next/font` (removes render-blocking Google Fonts `@import`).
2. Full metadata: `metadataBase`, Open Graph + Twitter cards, generated OG image, favicon from existing `buidly_mark.svg`.
3. JSON-LD `Organization` structured data.
4. `robots.ts` + `sitemap.ts`.
5. Fix navigation: dead `#` links removed/repointed, `id="process"` moved to the actual Process section, footer links to real anchors only.
6. Replace fake hardcoded calendar with a live Cal.com embed; remove stale date-bound urgency copy ("Q2 slots", "TUE 22 Apr").
7. Vercel Analytics (baseline measurement — precondition for any conversion claims).
8. Accessibility: skip link, `<main>` landmark, tab semantics on service cards, `prefers-reduced-motion`, contrast bump for `--fg4`.

## Tier 2 — Conversion architecture (next plan)

- Case studies as individual routes (`/work/surflux`, `/work/onefinity`, `/work/claynosaurz`) with own OG images, real product screenshots, problem→architecture→outcome depth. (Toptal pattern: filterable proof library.)
- Dedicated landing pages per service: `/mvp`, `/apps`, `/saas`, `/ai`, `/web3` — each with own proof, FAQ, CTA. (Evidence: dedicated LPs ~6x sitewide conversion.)
- Contextual social proof: quotes moved adjacent to the claims they support; real client logo SVGs in TrustBar (assets already in `public/assets/partners/`).
- Third-party validation: Clutch/GoodFirms profile links, ecosystem awards.
- Real pages for About/Team/Journal or keep them out of nav until they exist.

## Tier 3 — Motion & craft (after Tier 2)

- Scroll-driven case-study sequences (pinned sections, metric count-ups, imagery transitions). Benchmark: Humaan (11x Awwwards SOTD), typography-led, generous white space, restrained micro-interactions.
- Stack decision deferred: CSS scroll-driven animations vs Motion vs GSAP+Lenis — pick per sequence, keep a Core Web Vitals budget. ("Everyone uses GSAP" was refuted in verification.)
- Motion never sits between the visitor and "Book a call".

## Refuted claims — do not build on these

- "76% of B2B buyers decide based on design" (0-3 votes).
- Fletch PMM "+25%/+55% from messaging rewrite" figures (vendor testimonials).
- GSAP-dominance among award winners.

## Open questions

- Current baseline traffic/conversion (Analytics in Tier 1 answers this).
- Social-presence patterns for dev agencies: research produced zero verified claims — needs a dedicated pass.
- Whether Awwwards-grade motion helps or hurts B2B conversion — validate with data after Tier 3.
