# Tier 1: Trust Plumbing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix everything silently broken on buidly.com v3 — metadata/SEO, dead links, fake calendar, fonts, analytics, accessibility — so the site is a credible, measurable conversion surface.

**Architecture:** Single-page Next.js 16 App Router site with vanilla-CSS design system in `app/globals.css` and inline-styled components. All changes stay within that idiom: no new CSS framework, no restructure. New files are App Router conventions (`icon.svg`, `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`).

**Tech Stack:** Next.js 16.2.4, React 19, TypeScript 5, `next/font`, `@calcom/embed-react`, `@vercel/analytics`.

**Verification model:** This repo has no test infra and the work is config/markup. Per-task verification is `npm run build` (must pass) plus targeted greps. A final visual pass runs the dev server. Do not add a test framework for this.

---

### Task 1: Self-host fonts via next/font

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css:2` (remove `@import`), `:53-54`, `:42`, `:63`, `:80`, `:114`
- Modify: inline `fontFamily` refs in `components/Hero.tsx`, `components/Services.tsx`, `components/CTA.tsx`, `components/CaseStudies.tsx`, `components/Tweaks.tsx`, `components/Process.tsx`, `components/Testimonials.tsx`, `components/TrustBar.tsx`, `components/Pillars.tsx` (wherever grep finds them)

- [ ] **Step 1: Add fonts to layout.tsx**

```tsx
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
```

Apply on `<html>`: `className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}`.

- [ ] **Step 2: Remove the Google Fonts @import from globals.css line 2** and replace every hardcoded family:
  - `"Inter", system-ui, sans-serif` → `var(--font-inter), system-ui, sans-serif`
  - `"JetBrains Mono", ui-monospace, Menlo, monospace` and `"JetBrains Mono", monospace` → `var(--font-mono), ui-monospace, monospace`
  - `"Instrument Serif", "Times New Roman", serif` and `"Instrument Serif", serif` → `var(--font-serif), serif`

- [ ] **Step 3: Fix inline refs.** Run `grep -rln 'JetBrains Mono, monospace' components/` then in each file replace the string `fontFamily: "JetBrains Mono, monospace"` → `fontFamily: "var(--font-mono), monospace"`. In `components/Tweaks.tsx` replace `fontFamily: "Inter, sans-serif"` → `fontFamily: "var(--font-inter), sans-serif"`.

- [ ] **Step 4: Verify** — `npm run build` passes; `grep -rn 'fonts.googleapis' app/ components/` returns nothing.

- [ ] **Step 5: Commit** — `git commit -m "perf: self-host fonts via next/font, drop render-blocking @import"`

---

### Task 2: Favicon, full metadata, OG image

**Files:**
- Create: `app/icon.svg` (copy of `public/assets/logos/buidly_mark.svg`)
- Create: `app/opengraph-image.tsx`
- Modify: `app/layout.tsx:5-9` (metadata object)

- [ ] **Step 1:** `cp public/assets/logos/buidly_mark.svg app/icon.svg`

- [ ] **Step 2: Replace the metadata export in layout.tsx:**

```tsx
export const metadata: Metadata = {
  metadataBase: new URL("https://buidly.com"),
  title: "Buidly — Your next app, built to last, shipped in weeks.",
  description:
    "Senior engineering studio. Web, mobile, SaaS, AI, Web3. 25+ products shipped, $100M+ in critical infrastructure, zero security incidents.",
  openGraph: {
    title: "Buidly — Built to last. Shipped in weeks.",
    description:
      "Senior engineering studio. 25+ products shipped, $100M+ in critical infrastructure, zero security incidents.",
    url: "https://buidly.com",
    siteName: "Buidly",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buidly — Built to last. Shipped in weeks.",
    description:
      "Senior engineering studio. 25+ products shipped, $100M+ in critical infrastructure, zero security incidents.",
  },
};
```

(No `images` key — Next auto-wires `opengraph-image.tsx`.)

- [ ] **Step 3: Create `app/opengraph-image.tsx`:**

```tsx
import { ImageResponse } from "next/og";

export const alt = "Buidly — senior engineering studio. Built to last. Shipped in weeks.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(180deg, #061b39 0%, #03142d 100%)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "linear-gradient(135deg, #0b80ef 0%, #4db8ff 100%)",
              display: "flex",
            }}
          />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em" }}>buidly</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}>
            Built to last.
          </div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02, color: "#4db8ff" }}>
            Shipped in weeks.
          </div>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 24, color: "rgba(255,255,255,0.7)" }}>
          <div style={{ display: "flex" }}>25+ products shipped</div>
          <div style={{ display: "flex" }}>$100M+ secured</div>
          <div style={{ display: "flex" }}>0 security incidents</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
```

- [ ] **Step 4: Verify** — `npm run build`; build output lists `/opengraph-image` and `/icon.svg` routes.

- [ ] **Step 5: Commit** — `git commit -m "feat: favicon, OG/Twitter metadata, generated OG image"`

---

### Task 3: JSON-LD Organization structured data

**Files:**
- Modify: `app/layout.tsx` (inside `<body>`)

- [ ] **Step 1: Add above the RootLayout component:**

```tsx
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Buidly",
  url: "https://buidly.com",
  logo: "https://buidly.com/assets/logos/buidly_mark.svg",
  description:
    "Senior engineering studio building web, mobile, SaaS, AI, and Web3 products. 25+ products shipped since 2020.",
  foundingDate: "2020",
  email: "hello@buidly.com",
  address: [
    { "@type": "PostalAddress", addressLocality: "Bucharest", addressCountry: "RO" },
    { "@type": "PostalAddress", addressLocality: "Lisbon", addressCountry: "PT" },
  ],
};
```

- [ ] **Step 2: Render it first inside `<body>`:**

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
/>
```

Honesty constraint: do NOT add `AggregateRating` (the NPS 9.6 is not review markup) and do NOT add `sameAs` social URLs unless verified real (see Task 5 Step 2).

- [ ] **Step 3: Verify** — `npm run build`; then `grep -c 'application/ld+json' app/layout.tsx` = 1.

- [ ] **Step 4: Commit** — `git commit -m "feat: add Organization JSON-LD"`

---

### Task 4: robots.ts and sitemap.ts

**Files:**
- Create: `app/robots.ts`
- Create: `app/sitemap.ts`

- [ ] **Step 1: `app/robots.ts`:**

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://buidly.com/sitemap.xml",
  };
}
```

- [ ] **Step 2: `app/sitemap.ts`:**

```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://buidly.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
```

- [ ] **Step 3: Verify** — `npm run build` lists `/robots.txt` and `/sitemap.xml`.

- [ ] **Step 4: Commit** — `git commit -m "feat: robots.txt and sitemap.xml"`

---

### Task 5: Fix all dead navigation

**Files:**
- Modify: `components/Navbar.tsx:52-55`
- Modify: `components/Pillars.tsx:45` (remove `id="process"`)
- Modify: `components/Process.tsx` (add `id="process"` to its `<section>`)
- Modify: `components/CTA.tsx:307-414` (Footer)

- [ ] **Step 1: Fix the process anchor.** Remove `id="process"` from Pillars' section tag; add `id="process"` to the section tag in Process.tsx. Navbar's "Process" link currently scrolls to the wrong section.

- [ ] **Step 2: Verify social URLs.** WebSearch "buidly linkedin company" and "buidly twitter OR x.com". Keep a link ONLY if a real profile is confirmed; otherwise omit it entirely. Record the outcome in the commit message.

- [ ] **Step 3: Navbar links.** Replace the string array with items that exist:

```tsx
{[
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
].map((item) => (
  <a key={item.label} href={item.href} ...>{item.label}</a>
))}
```

("About" and "Journal" leave the nav until Tier 2 builds those pages.)

- [ ] **Step 4: Footer columns get real hrefs.** Change `columns` to carry hrefs and drop items with no destination:

```tsx
const columns: { h: string; items: { label: string; href: string }[] }[] = [
  {
    h: "Services",
    items: [
      { label: "MVP & Launch", href: "#services" },
      { label: "Custom Apps", href: "#services" },
      { label: "SaaS", href: "#services" },
      { label: "AI Integration", href: "#services" },
      { label: "Web3", href: "#services" },
    ],
  },
  {
    h: "Work",
    items: [
      { label: "Surflux", href: "#work" },
      { label: "OneFinity", href: "#work" },
      { label: "Claynosaurz", href: "#work" },
    ],
  },
  {
    h: "Company",
    items: [
      { label: "Process", href: "#process" },
      { label: "Testimonials", href: "#testimonials" },
    ],
  },
  {
    h: "Get in touch",
    items: [
      { label: "hello@buidly.com", href: "mailto:hello@buidly.com" },
      { label: "Book a call", href: "#cta" },
      // + LinkedIn/Twitter ONLY if verified in Step 2
    ],
  },
];
```

Update the render: `<a href={x.href} ...>{x.label}</a>`. Remove the bottom-bar `Privacy`/`Terms`/`Imprint` links (no pages exist; Tier 2 restores them with real content).

- [ ] **Step 5: Verify** — `npm run build`; `grep -n 'href="#"' components/*.tsx` returns nothing.

- [ ] **Step 6: Commit** — `git commit -m "fix: remove dead links, repoint nav/footer to real anchors, fix process anchor"`

---

### Task 6: Live Cal.com booking + remove stale urgency copy

**Files:**
- Modify: `package.json` (add `@calcom/embed-react`)
- Modify: `components/CTA.tsx:76` (button), `:52-55` (chip), `:144-299` (calendar card)
- Modify: `components/Navbar.tsx:98` ("Accepting Q2 slots")

- [ ] **Step 1:** `npm install @calcom/embed-react`

- [ ] **Step 2: Replace the fake calendar card.** Delete the hardcoded slots array/markup (CTA.tsx lines ~144-263, from `NEXT AVAILABLE` header through the slots `.map`) and render the embed inside the existing glass card div:

```tsx
import Cal from "@calcom/embed-react";

const CAL_LINK = "buidly"; // TODO(user): confirm actual cal.com handle

// inside the glass card, replacing header + slots:
<div style={{ borderRadius: 12, overflow: "hidden", minHeight: 420 }}>
  <Cal
    calLink={CAL_LINK}
    config={{ theme: "dark", layout: "month_view" }}
    style={{ width: "100%", height: "100%" }}
  />
</div>
```

Keep the "Prefer async? Email hello@buidly.com" note below it.

- [ ] **Step 3: Fix the primary button** — `<a href="#" className="btn btn-dark">` → `<a href={`https://cal.com/${CAL_LINK}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark">`.

- [ ] **Step 4: Remove date-bound urgency copy** (it is already stale — "Q2", "Apr 22"):
  - CTA chip: `1 Q2 slot remaining · replies within 24h` → `Replies within 24 hours`
  - Navbar status: `Accepting Q2 slots` → `Accepting new projects`
  - Hero: grep for `Q2` (`grep -rn "Q2" components/`) and replace the Hero slot line with `Now accepting new projects`.

- [ ] **Step 5: Verify** — `npm run build`; `grep -rn "Q2\|22.*Apr\|Apr.*22" components/` returns nothing.

- [ ] **Step 6: Commit** — `git commit -m "feat: live Cal.com booking embed, drop hardcoded slots and stale urgency copy"`

---

### Task 7: Vercel Analytics

**Files:**
- Modify: `package.json`, `app/layout.tsx`

- [ ] **Step 1:** `npm install @vercel/analytics`

- [ ] **Step 2:** In layout.tsx: `import { Analytics } from "@vercel/analytics/react";` and render `<Analytics />` as the last child of `<body>`.

- [ ] **Step 3: Verify** — `npm run build`.

- [ ] **Step 4: Commit** — `git commit -m "feat: add Vercel Analytics"`

---

### Task 8: Accessibility pass

**Files:**
- Modify: `app/page.tsx` (skip link + `<main>`)
- Modify: `app/globals.css` (skip-link styles, reduced motion, `--fg4` contrast)
- Modify: `components/Services.tsx` (tab semantics — read the file first; the service selector buttons need `aria-selected`/`role`)

- [ ] **Step 1: Skip link + main landmark in page.tsx:**

```tsx
<a href="#main" className="skip-link">Skip to content</a>
<Navbar />
<main id="main">
  <Hero />
  ...all sections except Navbar/Footer/Tweaks...
</main>
<Footer />
<Tweaks />
```

- [ ] **Step 2: globals.css additions:**

```css
.skip-link {
  position: absolute; left: -9999px; top: 0; z-index: 300;
  background: var(--ink); color: #fff; padding: 10px 18px;
  border-radius: 0 0 8px 0; font-size: 14px;
}
.skip-link:focus { left: 0; }

@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
  .reveal { opacity: 1; transform: none; transition: none; }
  * { scroll-behavior: auto !important; }
}
```

- [ ] **Step 3: Contrast.** In `:root`, change `--fg4: #8395ae` → `--fg4: #64789b` (≥4.5:1 on white; verify with a contrast calc during execution and adjust to the nearest passing value that stays in the palette's hue).

- [ ] **Step 4: Services tab semantics.** Read `components/Services.tsx`; on the container of the five selector buttons add `role="tablist"`, on each `<button>` add `role="tab"` and `aria-selected={active === i}`; on the detail panel add `role="tabpanel"`.

- [ ] **Step 5: Verify** — `npm run build`; manual keyboard tab-through in the visual pass (Task 9).

- [ ] **Step 6: Commit** — `git commit -m "a11y: skip link, main landmark, reduced motion, contrast, tab semantics"`

---

### Task 9: Final verification

- [ ] **Step 1:** `npm run build` — clean.
- [ ] **Step 2:** `npm run dev` — load the page, confirm: fonts render (Inter/JetBrains Mono/Instrument Serif), favicon shows, no dead links (click every nav/footer link), Cal.com embed loads, no console errors, reveal animations still work.
- [ ] **Step 3:** Check `curl -s localhost:3000 | grep -o 'application/ld+json\|og:image\|twitter:card'` — all present.
- [ ] **Step 4:** Final commit of any fixups; do not push unless asked.
