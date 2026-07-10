# Tier 3: Motion Layer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Zero-dependency motion: staggered reveals, metric count-ups, CSS scroll parallax, micro-interactions — on case pages (full) and homepage (accents). CTA/booking/TrustBar/landing pages untouched.

**Architecture:** Two small client leaf components (`Reveal`, `CountUp`) + pure-CSS parallax behind `@supports (animation-timeline: view())` + CSS entrance choreography. SSR always renders final content; motion is enhancement. `prefers-reduced-motion` disables everything.

**Spec:** `docs/superpowers/specs/2026-07-11-tier3-motion-design.md`

**Verification model:** `npm run build` per task; final browser pass incl. reduced-motion emulation and no-JS content check.

---

### Task 1: Motion primitives + CSS

**Files:**
- Create: `components/motion/Reveal.tsx`
- Create: `components/motion/CountUp.tsx`
- Modify: `app/globals.css` (parallax, hero entrance, hover-lift, next-link arrow)

- [ ] **Step 1: `components/motion/Reveal.tsx`:**

```tsx
"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

let sharedObserver: IntersectionObserver | null = null;
const onReveal = new WeakMap<Element, () => void>();

function getObserver() {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            onReveal.get(e.target)?.();
            sharedObserver!.unobserve(e.target);
            onReveal.delete(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
  }
  return sharedObserver;
}

/**
 * Scroll-reveal wrapper. SSR/no-JS renders content fully visible; on hydration,
 * elements still below the viewport get the .reveal treatment and animate in
 * on first intersection. Elements already on screen at mount are left visible
 * (no flash). prefers-reduced-motion is handled by the existing CSS rule.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"static" | "hidden" | "visible">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Already (partially) on screen at mount → don't hide what the user can see.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setPhase("hidden");
    onReveal.set(el, () => setPhase("visible"));
    const obs = getObserver();
    obs.observe(el);
    return () => {
      obs.unobserve(el);
      onReveal.delete(el);
    };
  }, []);

  const cls = [phase !== "static" ? "reveal" : "", phase === "visible" ? "visible" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div ref={ref} className={cls || undefined} style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: `components/motion/CountUp.tsx`:**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(value: string) {
  const m = value.match(/^([^0-9]*)([0-9]+(?:[.,][0-9]+)?)(.*)$/);
  if (!m) return null;
  const numStr = m[2].replace(",", ".");
  return {
    prefix: m[1],
    num: parseFloat(numStr),
    suffix: m[3],
    decimals: (numStr.split(".")[1] ?? "").length,
  };
}

/**
 * Animates the numeric part of a display value ("$100M+", "42ms", "99.98%")
 * from 0 to its final number when scrolled into view. SSR and no-JS render the
 * final value (no CLS, SEO-safe). Respects prefers-reduced-motion.
 */
export default function CountUp({ value, duration = 1200 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseValue(value);
    const el = ref.current;
    if (!parsed || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(`${parsed.prefix}${(parsed.num * eased).toFixed(parsed.decimals)}${parsed.suffix}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return (
    <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      {display}
    </span>
  );
}
```

- [ ] **Step 3: globals.css additions** (append as a new `/* ——— Motion (Tier 3) ——— */` section at the end):

```css
/* ——— Motion (Tier 3) ——— */

/* Case-hero entrance choreography (on load, not scroll) */
@keyframes hero-enter {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
.hero-stagger > * { animation: hero-enter .7s var(--ease) both; }
.hero-stagger > *:nth-child(1) { animation-delay: .05s; }
.hero-stagger > *:nth-child(2) { animation-delay: .13s; }
.hero-stagger > *:nth-child(3) { animation-delay: .21s; }
.hero-stagger > *:nth-child(4) { animation-delay: .29s; }
.hero-stagger > *:nth-child(5) { animation-delay: .37s; }
.hero-stagger > *:nth-child(6) { animation-delay: .45s; }

/* Card hover lift (used on /work index cards) */
.hover-lift { transition: transform .3s var(--ease), box-shadow .3s var(--ease); }
.hover-lift:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -18px rgba(10,41,87,.25); }

/* Next-project arrow nudge */
.next-link .arrow-char { display: inline-block; transition: transform .25s var(--ease); }
.next-link:hover .arrow-char { transform: translateX(8px); }

/* Scroll-driven parallax — progressive enhancement */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    @keyframes parallax-drift {
      from { transform: translateY(18px); }
      to { transform: translateY(-18px); }
    }
    @keyframes parallax-drift-img {
      from { transform: translateY(14px) scale(1.08); }
      to { transform: translateY(-14px) scale(1.08); }
    }
    .parallax { animation: parallax-drift linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; }
    .parallax-img { animation-name: parallax-drift-img; }
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-stagger > * { animation: none; }
  .hover-lift, .next-link .arrow-char { transition: none; }
}
```

- [ ] **Step 4: Verify** — `npm run build` passes.
- [ ] **Step 5: Commit** — `git commit -m "feat: zero-dep motion primitives (Reveal, CountUp, parallax CSS)"` (NO trailers of any kind).

---

### Task 2: Case pages + /work index integration

**Files:**
- Modify: `components/work/CasePageSections.tsx`
- Modify: `components/work/CaseImageSlot.tsx`
- Modify: `app/work/page.tsx`

- [ ] **Step 1: CaseHero entrance + count-ups.** In `CasePageSections.tsx`:
  (a) `import CountUp from "@/components/motion/CountUp";` and `import Reveal from "@/components/motion/Reveal";`
  (b) In `CaseHero`, add `className="hero-stagger"` alongside the existing style on the inner `wrap-wide` div: `<div className="wrap-wide hero-stagger" style={{ position: "relative" }}>`. (It has exactly 6 children: eyebrow, h1, tagline p, chips div, timeline div, metrics grid — matching the nth-child delays.)
  (c) In the hero metrics map, replace `{m.value}` with `<CountUp value={m.value} />`.

- [ ] **Step 2: CaseStory reveals.** Wrap the top-level hero image slot: `<Reveal><CaseImageSlot image={cs.heroImage} accent={cs.accent} /></Reveal>`. For each section grid row: wrap the TEXT column div's content in `<Reveal>` and the image column (when present) in `<Reveal delay={120}>` — keep the `order` styles on the outer column divs (Reveal goes INSIDE each column div, not around it, so grid order is untouched).

- [ ] **Step 3: QuoteBand + NextProject.** Wrap `CaseQuoteBand`'s inner `.wrap` content in `<Reveal>`. In `NextProject`: wrap the section's inner flex content in `<Reveal>`; on the `<Link>` add `className="next-link"`; change the arrow `<span style={{ color: "var(--accent)" }}>→</span>` to `<span className="arrow-char" style={{ color: "var(--accent)" }}>→</span>`.

- [ ] **Step 4: Parallax in CaseImageSlot.** Restructure the conditional children:

```tsx
      {image.src ? (
        <div className="parallax parallax-img" style={{ position: "absolute", inset: 0 }}>
          <Image src={image.src} alt={image.alt} fill style={{ objectFit: "cover" }} sizes="(max-width: 960px) 100vw, 1280px" />
        </div>
      ) : (
        <>
          <div
            className="pattern-optional"
            style={{ /* unchanged pattern div */ }}
          />
          <div aria-hidden="true" style={{ display: "contents" }}>
            <div className="parallax" style={{ position: "relative", width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CaseMockup type={image.mockFallback} accent={accent} />
            </div>
          </div>
        </>
      )}
```

(Keep the existing `aria-hidden` wrapper; the `.parallax` div sits inside it. The slot's 32px padding absorbs the ±18px drift; images use the scaled variant so no edges show.)

- [ ] **Step 5: /work index cards.** In `app/work/page.tsx`: wrap each card `<Link>` in `<Reveal delay={i * 100}>` (change `.map((cs) =>` to `.map((cs, i) =>`), and add `hover-lift` to the Link's className (`className="hover-lift"` — it currently has only inline styles).

- [ ] **Step 6: Verify** — `npm run build`; then dev server: case page shows entrance stagger, metrics count up, sections reveal on scroll, parallax drifts (Chrome), next-project arrow nudges on hover.
- [ ] **Step 7: Commit** — `git commit -m "feat: case pages motion — entrance choreography, count-ups, reveals, parallax"` (no trailers).

---

### Task 3: Homepage accents

**Files:**
- Modify: `components/Hero.tsx` (stats count-ups)
- Modify: `components/Pillars.tsx` (numbers count-ups)
- Modify: `components/CaseStudies.tsx` (card metric count-ups + section-head reveal)
- Modify: `components/Services.tsx`, `components/Process.tsx`, `components/Testimonials.tsx` (section-head reveals)

- [ ] **Step 1: Hero stats.** In `components/Hero.tsx`, locate the three hero stats (values "25+", "$100M+", "0" with labels Products shipped / Assets secured / Security incidents). Wrap each displayed VALUE in `<CountUp value="..." />` (import it). Do not touch the rotating-word machinery or anything else.

- [ ] **Step 2: Pillars.** In `components/Pillars.tsx`, the three big stat values ("100%", "4×", "−40%"): wrap each in `<CountUp value="..." />`. (If the × or − symbols are separate JSX nodes, pass the full display string to CountUp instead and remove the separate nodes — CountUp preserves prefix/suffix.)

- [ ] **Step 3: Case-card metrics.** In `components/CaseStudies.tsx` `CaseStudyCard`, metric render `{m.v}` → `<CountUp value={m.v} />`.

- [ ] **Step 4: Section-head reveals.** In each of Services.tsx, Pillars.tsx, Process.tsx, CaseStudies.tsx, Testimonials.tsx: wrap the contents of the `.section-head` div in a single `<Reveal>` (one wrapper per section; `import Reveal from "@/components/motion/Reveal";`). Do NOT touch CTA.tsx, TrustBar.tsx, Navbar.tsx.

- [ ] **Step 5: Verify** — `npm run build`; homepage: stats count up on load, section heads reveal on scroll, nothing moved in CTA/TrustBar; `curl -s localhost:PORT | grep -o '25+\|\$100M+'` still finds final values in SSR HTML.
- [ ] **Step 6: Commit** — `git commit -m "feat: homepage motion accents — stat count-ups, section reveals"` (no trailers).

---

### Task 4: Final verification + whole-branch review

- [ ] **Step 1:** `npm run build` clean.
- [ ] **Step 2:** Browser pass: `/work/surflux` (entrance, count-up, reveals, parallax), `/` (stat count-ups, reveals), reduced-motion emulation (everything static, content fully visible), JS-disabled curl check (final values + all section text present in HTML).
- [ ] **Step 3:** Whole-branch review (fable): CLS risk, hydration warnings, observer leaks, reduced-motion completeness, no motion added to CTA/booking/TrustBar/landing pages, homepage regressions.
- [ ] **Step 4:** Screenshots to user; fixups; merge/push per user's standing pattern after approval.
