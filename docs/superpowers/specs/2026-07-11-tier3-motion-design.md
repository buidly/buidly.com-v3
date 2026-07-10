# Tier 3 "Motion Layer" — Design Spec

**Date:** 2026-07-11
**Approved decisions (Dragos):** zero-dependency stack (1A); case pages + homepage accents, CTA/booking areas stay motion-free (2A).
**Research basis:** Awwwards-verified trends (typography, animation, micro-interactions, white space; Humaan as exemplar); caveat that craft ≠ conversion — motion never sits between visitor and booking. "GSAP required" was refuted; zero-dep fits the repo's no-dependency idiom and Core Web Vitals budget.

## Goal

Make the case-study pages and homepage feel crafted and alive — staggered reveal choreography, metric count-ups, subtle scroll parallax — with zero new dependencies, no CLS, and full `prefers-reduced-motion` support.

## 1. Building blocks (`components/motion/`)

### `Reveal.tsx` (client)
- Props: `children`, `delay?: number` (ms, for stagger), `as?: "div"|"section"|"span"` (default div), `className?`, `style?`.
- Renders wrapper with existing `.reveal` class; one shared IntersectionObserver (module-level, threshold ~0.15, `rootMargin: "0px 0px -40px 0px"`) adds `.visible` on first intersect, then unobserves. `transitionDelay` from `delay`.
- SSR renders `.reveal` (opacity 0) — but if JS never runs, content must not stay invisible: add a `.no-js` guard via `<noscript>`? Simpler: the component sets `.reveal` only on mount (initial SSR/no-JS markup has no class → content visible; after hydration, class is applied and observer immediately evaluates). Small flash tradeoff is acceptable and safest for SEO/no-JS.
- Existing `@media (prefers-reduced-motion: reduce)` rule already neutralizes `.reveal` — no JS check needed for reveals.

### `CountUp.tsx` (client)
- Props: `value: string` (e.g. "$100M+", "42ms", "99.98%", "180k", "0", "25+", "4×", "−40%"), `duration?: number` (default 1200ms).
- Parses `value` into prefix / numeric part / suffix (regex on first number incl. decimals); animates the numeric part 0→final with rAF + easeOut; preserves decimal places; prefix/suffix render statically.
- SSR renders the FINAL value (no hydration mismatch, no CLS, SEO-safe); animation starts only when scrolled into view (shared observer). If `prefers-reduced-motion` (checked via matchMedia) → never animates, keeps final value.
- Wrapper `<span style={{ fontVariantNumeric: "tabular-nums" }}>` so digits don't jitter width (site already uses tnum in metric styles).
- Non-parseable values render as-is, no animation.

### Scroll parallax (pure CSS, progressive enhancement)
In globals.css, behind `@supports (animation-timeline: view())` and NOT under reduced motion:

```css
@keyframes parallax-drift { from { transform: translateY(24px); } to { transform: translateY(-24px); } }
.parallax { animation: parallax-drift linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; }
```

Applied to inner content of case-page image slots and case-card mockups (inner element, not the clipping container, so borders/radius don't move). Browsers without support: static, fine.

### Micro-interactions (pure CSS additions)
- `.hover-lift` — translateY(-4px) + shadow on hover for /work index cards (transition transform/box-shadow .3s var(--ease)).
- NextProject arrow: slide on hover (reuse existing `.btn svg.arrow` pattern via a `.link-arrow` class).

## 2. Where motion goes

### Case-study pages (full treatment)
- **CaseHero**: entrance choreography on load (not scroll): eyebrow → h1 → tagline → chips → timeline → metrics, staggered ~80ms via a CSS-only entrance (`.hero-enter` keyframe with animation-delay per child; reduced-motion disables). Metric values use `CountUp` (trigger immediately on mount since hero is above fold).
- **CaseStory**: each section wrapped in `Reveal` (text delay 0, image delay 120ms); hero image slot in `Reveal`; image-slot inner content gets `.parallax`.
- **CaseQuoteBand**: `Reveal`.
- **NextProject**: `Reveal`; arrow hover slide.
- **/work index**: cards in `Reveal` with 100ms stagger; `.hover-lift` on cards.

### Homepage (accents only)
- **Hero stats** (25+ / $100M+ / 0): `CountUp`.
- **Pillars numbers** (100% / 4× / −40%): `CountUp`.
- **Case-card metrics** (per card): `CountUp`.
- **Section reveals**: wrap the section-head blocks of Services, Pillars, Process, CaseStudies, Testimonials in `Reveal` (single wrapper each, no deep choreography).
- **Explicitly untouched**: CTA section, BookingSection, TrustBar marquee (already animated), Navbar, landing pages (Tier 3b if wanted).

## 3. Constraints

- Transform/opacity only — zero layout-affecting animation, zero CLS.
- SSR always renders final content (SEO + no-JS safe); motion is enhancement.
- `prefers-reduced-motion`: reveals + parallax neutralized via existing/extended CSS; CountUp checks matchMedia and renders static.
- No new dependencies; total new JS ≈ 2 small client components.
- Server components stay server where possible — only Reveal/CountUp leaves are client.

## 4. Verification

- Build green; homepage + case pages render fully with JS disabled (curl HTML contains final metric values and section text).
- Browser pass: entrance choreography on case hero, count-ups fire once in view, parallax visible in Chrome, hover-lift works; `prefers-reduced-motion` emulation shows static site.
- No hydration warnings in dev console (excluding the known browser-extension false positive).

## Out of scope
Landing-page motion, pinned/scroll-jacked storytelling, smooth-scroll libraries, view transitions.
