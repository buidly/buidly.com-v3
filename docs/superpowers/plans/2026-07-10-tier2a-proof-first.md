# Tier 2a: Proof First Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Case-study routes (`/work`, `/work/<slug>` × 3) with editorial long-scroll layout and image-slot fallbacks, real logos in the TrustBar, and contextual social proof on the homepage.

**Architecture:** Single template `app/work/[slug]/page.tsx` rendering typed content objects from `content/work/`. Existing stylized mockups (`CaseMockup`) extracted to a shared component and used as fallbacks until real screenshots exist. All styling follows the repo idiom: globals.css utility classes + inline styles, no new CSS framework.

**Tech Stack:** Next.js 16 App Router (static generation, async `params`), `next/og` for per-study OG images, `next/image` for real screenshots.

**Spec:** `docs/superpowers/specs/2026-07-10-tier2a-proof-first-design.md`

**Verification model:** No test infra (marketing site). Per-task verification is `npm run build` + targeted greps; final task is a visual browser pass. Content accuracy is verified by the user via `CONTENT-REVIEW.md` (Task 10).

**Next 16 note:** `params` in pages, `generateMetadata`, and OG images is a **Promise** — always `const { slug } = await params`.

---

### Task 1: Content types + extract CaseMockup

**Files:**
- Create: `content/work/types.ts`
- Create: `components/work/CaseMockup.tsx`
- Modify: `components/CaseStudies.tsx` (remove mock components, import shared one)

- [ ] **Step 1: Create `content/work/types.ts`:**

```ts
export type MockType = "dashboard" | "bridge" | "mobile";

export type CaseImage = {
  /** Set when a real screenshot exists in public/assets/work/<slug>/ — flips the slot from stylized mock to real image. */
  src?: string;
  alt: string;
  aspect: "16/9" | "4/3" | "9/16";
  mockFallback: MockType;
};

export type CaseMetric = { value: string; label: string };
export type CaseSection = { heading: string; body: string; image?: CaseImage };
export type CaseQuote = { text: string; by: string; role: string };

export type CaseStudy = {
  slug: string;
  client: string;
  chain: string;
  accent: string;
  title: string;
  tagline: string;
  /** 1-2 sentence summary used on the /work index and in meta descriptions. */
  summary: string;
  sector: string[];
  stack: string[];
  timeline: string;
  metrics: [CaseMetric, CaseMetric, CaseMetric];
  heroImage: CaseImage;
  sections: CaseSection[];
  quote: CaseQuote;
  /** Slug of the next project (circular chain across all studies). */
  next: string;
};
```

- [ ] **Step 2: Create `components/work/CaseMockup.tsx`** by MOVING (cut, not copy) the four functions `CaseMockup`, `DashboardMock`, `BridgeMock`, `MobileMock` from `components/CaseStudies.tsx:295-801` verbatim into the new file. Header of the new file:

```tsx
import type { MockType } from "@/content/work/types";

export default function CaseMockup({ type, accent }: { type: MockType; accent: string }) {
  if (type === "dashboard") return <DashboardMock accent={accent} />;
  if (type === "bridge") return <BridgeMock accent={accent} />;
  if (type === "mobile") return <MobileMock accent={accent} />;
  return null;
}
```

(The three mock functions follow unchanged, as non-exported functions in this file.)

- [ ] **Step 3: Update `components/CaseStudies.tsx`:** add `import CaseMockup from "./work/CaseMockup";` at the top; delete the moved functions; the existing `<CaseMockup type={data.mock} accent={data.accent} />` call site stays as-is. The local `CaseData["mock"]` type union is structurally identical to `MockType`, so no other change is needed.

- [ ] **Step 4: Verify** — `npm run build` passes; `grep -c "function DashboardMock" components/CaseStudies.tsx` returns 0.

- [ ] **Step 5: Commit** — `git commit -m "refactor: extract CaseMockup for reuse, add case-study content types"`

---

### Task 2: Surflux content file

**Files:**
- Create: `content/work/surflux.ts`

- [ ] **Step 1: Create the file:**

```ts
import type { CaseStudy } from "./types";

export const surflux: CaseStudy = {
  slug: "surflux",
  client: "Mysten Labs",
  chain: "Sui",
  accent: "#4da2ff",
  title: "Surflux",
  tagline: "The data layer for Sui Network.",
  summary:
    "Real-time data infrastructure powering Sui's developer ecosystem — built from zero in 11 weeks, now in production across 12+ major dApps.",
  sector: ["Web3", "Infrastructure", "Developer tooling"],
  stack: ["Rust", "gRPC", "PostgreSQL", "Sui"],
  timeline: "11 weeks to production",
  metrics: [
    { value: "11", label: "weeks to prod" },
    { value: "340M+", label: "events indexed" },
    { value: "42ms", label: "p95 latency" },
  ],
  heroImage: { alt: "Surflux real-time event stream dashboard", aspect: "16/9", mockFallback: "dashboard" },
  sections: [
    {
      heading: "The problem",
      body: "Every team building on Sui was solving the same problem in isolation: getting reliable, real-time chain data into their product. Raw RPC access is too low-level for application work, so each dApp team was writing and operating its own indexer — duplicated effort, inconsistent data quality, and infrastructure none of them wanted to own. The ecosystem needed a shared data layer: one source of indexed, queryable, streaming chain data that any developer could build on.",
    },
    {
      heading: "The constraints",
      body: "Protocol-grade reliability from day one — downstream dApps would depend on this in production. Latency low enough for real-time trading interfaces. And a hard timeline: the ecosystem was growing now, so the first production release had to ship in weeks, not quarters.",
    },
    {
      heading: "Architecture & approach",
      body: "We built Surflux as a set of Rust services around a streaming core: flux streams for real-time event delivery, an NFT Indexing API, DeepBook indexing for order-book data, and gRPC interfaces for high-throughput consumers. Each indexing pipeline is independently deployable and monitored, so a failure in one domain never degrades the others. From zero to the first production deployment took 11 weeks.",
      image: { alt: "Surflux architecture — indexing pipelines and streaming core", aspect: "4/3", mockFallback: "dashboard" },
    },
    {
      heading: "The outcome",
      body: "Surflux runs in production across 12+ major Sui dApps, has indexed over 340 million events, and serves queries at 42ms p95 latency. It's core ecosystem infrastructure — the kind developers stop thinking about because it just works.",
    },
  ],
  quote: {
    text: "Buidly pushing infra forward on Sui where it matters.",
    by: "George Danezis",
    role: "Chief Scientist, Mysten Labs",
  },
  next: "onefinity",
};
```

- [ ] **Step 2: Commit** — `git commit -m "content: Surflux case study"`

---

### Task 3: OneFinity content file

**Files:**
- Create: `content/work/onefinity.ts`

- [ ] **Step 1: Create the file:**

```ts
import type { CaseStudy } from "./types";

export const onefinity: CaseStudy = {
  slug: "onefinity",
  client: "OneFinity",
  chain: "MultiversX",
  accent: "#e8465a",
  title: "Cross-chain bridge",
  tagline: "A sovereign blockchain and bridge handling $100M+ in TVL.",
  summary:
    "Custom appchain plus a production bridge to Ethereum, Solana, and MultiversX — audited contracts and monitoring infrastructure securing $100M+ in user assets with zero incidents.",
  sector: ["Web3", "Infrastructure", "DeFi"],
  stack: ["Rust", "Solidity", "MultiversX", "Ethereum", "Solana"],
  timeline: "Production bridge, zero-downtime deployment",
  metrics: [
    { value: "$100M+", label: "total value" },
    { value: "0", label: "incidents" },
    { value: "4", label: "chains bridged" },
  ],
  heroImage: { alt: "OneFinity bridge interface", aspect: "16/9", mockFallback: "bridge" },
  sections: [
    {
      heading: "The problem",
      body: "OneFinity needed its own sovereign chain — and a way for users to move real value onto it from the ecosystems where that value already lived: Ethereum, Solana, and MultiversX. A bridge is the highest-stakes component in Web3: it custodies user assets in flight, and a single flaw is unrecoverable. This is the category of infrastructure where most teams can't even scope the work.",
    },
    {
      heading: "The constraints",
      body: "User assets at nine-figure scale meant security wasn't a feature — it was the product. Every contract audited before mainnet. Deployments with zero downtime, because a bridge that pauses is a bridge users stop trusting. And full observability: monitoring that surfaces anomalies before they become incidents.",
    },
    {
      heading: "Architecture & approach",
      body: "We built a custom appchain and a production bridge connecting it to Ethereum, Solana, and MultiversX. Audited smart contracts on every chain, a relayer layer designed for safe failure (halt, never guess), and monitoring infrastructure watching every transfer end to end. Deployment pipelines were built for zero-downtime releases from day one.",
      image: { alt: "Bridge architecture across four chains", aspect: "4/3", mockFallback: "bridge" },
    },
    {
      heading: "The outcome",
      body: "The bridge operates in production handling over $100M in total value locked across 4 chains — with zero security incidents. It is the load-bearing infrastructure of the OneFinity ecosystem.",
    },
  ],
  quote: {
    text: "The kind of infrastructure work most teams can't even scope, let alone ship.",
    by: "Lucian Mincu",
    role: "Co-Founder, MultiversX",
  },
  next: "claynosaurz",
};
```

- [ ] **Step 2: Commit** — `git commit -m "content: OneFinity case study"`

---

### Task 4: Claynosaurz content file + registry

**Files:**
- Create: `content/work/claynosaurz.ts`
- Create: `content/work/index.ts`

- [ ] **Step 1: Create `content/work/claynosaurz.ts`:**

```ts
import type { CaseStudy } from "./types";

export const claynosaurz: CaseStudy = {
  slug: "claynosaurz",
  client: "Claynosaurz",
  chain: "Solana",
  accent: "#14f195",
  title: "Popkins NFT drop",
  tagline: "NFT infrastructure at scale for one of Solana's biggest brands.",
  summary:
    "High-traffic minting infrastructure for the Popkins drop — 180k concurrent users, 99.98% uptime, every mint settled and every NFT delivered.",
  sector: ["Web3", "Consumer", "NFT"],
  stack: ["Solana", "TypeScript", "Redis", "PostgreSQL"],
  timeline: "Zero-failure launch at peak load",
  metrics: [
    { value: "180k", label: "concurrent users" },
    { value: "99.98%", label: "uptime" },
    { value: "12s", label: "mint settlement" },
  ],
  heroImage: { alt: "Popkins mint experience on mobile", aspect: "16/9", mockFallback: "mobile" },
  sections: [
    {
      heading: "The problem",
      body: "Claynosaurz is one of the biggest consumer brands on Solana, and the Popkins drop was set to pull an enormous audience into a single moment. NFT mints fail in public: when infrastructure buckles under peak load, users see it live, on-chain, and on social media within minutes. The mandate was simple to state and hard to deliver — every mint settles, every NFT is delivered, no matter the traffic.",
    },
    {
      heading: "The constraints",
      body: "Peak load measured in hundreds of thousands of concurrent users, arriving in the same minute. Real-time inventory that can never oversell. And a fixed, public launch date — no soft launch, no second chance.",
    },
    {
      heading: "Architecture & approach",
      body: "We built the minting infrastructure, backend, and real-time inventory system for the drop. The design assumed worst-case traffic from the start: queueing that degrades gracefully instead of collapsing, inventory state engineered for correctness under concurrent writes, and load testing against traffic profiles well beyond projections.",
      image: { alt: "Mint queue and real-time inventory dashboard", aspect: "4/3", mockFallback: "mobile" },
    },
    {
      heading: "The outcome",
      body: "The drop handled 180,000 concurrent users at peak with 99.98% uptime and 12-second mint settlement. Zero failures: every mint settled, every NFT delivered.",
    },
  ],
  quote: {
    text: "Buidly is the kind of best-kept-secret team I want all to myself.",
    by: "Nypam",
    role: "Head of Product, Claynosaurz",
  },
  next: "surflux",
};
```

- [ ] **Step 2: Create `content/work/index.ts`:**

```ts
import type { CaseStudy } from "./types";
import { surflux } from "./surflux";
import { onefinity } from "./onefinity";
import { claynosaurz } from "./claynosaurz";

export const CASE_STUDIES: CaseStudy[] = [surflux, onefinity, claynosaurz];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
```

- [ ] **Step 3: Verify** — `npm run build` passes (content files typecheck).

- [ ] **Step 4: Commit** — `git commit -m "content: Claynosaurz case study + registry"`

---

### Task 5: Case-page components

**Files:**
- Create: `components/work/CaseImageSlot.tsx`
- Create: `components/work/CasePageSections.tsx`

- [ ] **Step 1: Create `components/work/CaseImageSlot.tsx`:**

```tsx
import Image from "next/image";
import CaseMockup from "./CaseMockup";
import type { CaseImage } from "@/content/work/types";

export default function CaseImageSlot({ image, accent }: { image: CaseImage; accent: string }) {
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: image.aspect,
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
        border: "1px solid var(--border)",
        background: `linear-gradient(135deg, ${accent}12 0%, ${accent}04 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: image.src ? 0 : 32,
      }}
    >
      {image.src ? (
        <Image src={image.src} alt={image.alt} fill style={{ objectFit: "cover" }} sizes="(max-width: 960px) 100vw, 1280px" />
      ) : (
        <>
          <div
            className="pattern-optional"
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.4,
              backgroundImage: `linear-gradient(${accent}10 1px, transparent 1px), linear-gradient(90deg, ${accent}10 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />
          <CaseMockup type={image.mockFallback} accent={accent} />
        </>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create `components/work/CasePageSections.tsx`** (server components — hero, story sections, quote band, next-project):

```tsx
import Link from "next/link";
import type { CaseStudy } from "@/content/work/types";
import CaseImageSlot from "./CaseImageSlot";

export function CaseHero({ cs }: { cs: CaseStudy }) {
  return (
    <section
      style={{
        background: "linear-gradient(180deg, #061b39 0%, #03142d 100%)",
        color: "#fff",
        padding: "160px 0 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="blueprint-dark pattern-optional" style={{ position: "absolute", inset: 0, opacity: 0.7 }} />
      <div className="wrap-wide" style={{ position: "relative" }}>
        <div className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,.5)", letterSpacing: ".15em", marginBottom: 20 }}>
          WORK / {cs.chain.toUpperCase()} · CLIENT: {cs.client.toUpperCase()}
        </div>
        <h1 className="display" style={{ color: "#fff", marginTop: 0, marginBottom: 20, fontSize: "clamp(44px, 6.5vw, 92px)" }}>
          {cs.title}
        </h1>
        <p style={{ fontSize: 21, lineHeight: 1.5, color: "rgba(255,255,255,.75)", maxWidth: 640, marginBottom: 36 }}>{cs.tagline}</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
          {[...cs.sector, ...cs.stack].map((t) => (
            <span key={t} className="chip on-dark" style={{ gap: 0 }}>
              {t}
            </span>
          ))}
        </div>
        <div className="mono" style={{ fontSize: 11, color: "var(--blue-bright)", letterSpacing: ".1em", marginBottom: 44 }}>
          {cs.timeline.toUpperCase()}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 180px))",
            gap: 0,
            borderTop: "1px solid rgba(255,255,255,.12)",
            paddingTop: 24,
          }}
        >
          {cs.metrics.map((m, i) => (
            <div key={i} style={{ paddingRight: 20, borderRight: i < 2 ? "1px solid rgba(255,255,255,.08)" : "none", paddingLeft: i > 0 ? 20 : 0 }}>
              <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1, fontFeatureSettings: '"tnum"' }}>{m.value}</div>
              <div className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.5)", letterSpacing: ".08em", marginTop: 6 }}>{m.label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseStory({ cs }: { cs: CaseStudy }) {
  return (
    <section className="section-sm" style={{ background: "#fff" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 72 }}>
        <CaseImageSlot image={cs.heroImage} accent={cs.accent} />
        {cs.sections.map((s, i) => (
          <div
            key={s.heading}
            style={{
              display: "grid",
              gridTemplateColumns: s.image ? "1fr 1fr" : "minmax(0, 720px)",
              gap: 64,
              alignItems: "center",
            }}
            className={s.image ? "case-story-grid" : undefined}
          >
            <div style={{ order: s.image && i % 2 === 1 ? 2 : 1 }}>
              <div className="eyebrow" style={{ marginBottom: 16 }}>{`0${i + 1}`}</div>
              <h2 className="display" style={{ fontSize: "clamp(26px, 2.6vw, 36px)", letterSpacing: "-0.02em", lineHeight: 1.1, marginTop: 0, marginBottom: 16 }}>
                {s.heading}
              </h2>
              <p className="body" style={{ margin: 0 }}>{s.body}</p>
            </div>
            {s.image && (
              <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
                <CaseImageSlot image={s.image} accent={cs.accent} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function CaseQuoteBand({ cs }: { cs: CaseStudy }) {
  return (
    <section style={{ background: "var(--bg-tint)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "72px 0" }}>
      <div className="wrap" style={{ maxWidth: 900 }}>
        <blockquote style={{ margin: 0, borderLeft: `3px solid ${cs.accent}`, paddingLeft: 28 }}>
          <p style={{ fontSize: "clamp(20px, 2vw, 28px)", lineHeight: 1.4, color: "var(--ink)", fontWeight: 500, margin: "0 0 16px", letterSpacing: "-0.01em" }}>
            &ldquo;{cs.quote.text}&rdquo;
          </p>
          <cite className="mono" style={{ fontSize: 12, color: "var(--fg3)", fontStyle: "normal", letterSpacing: ".04em" }}>
            {cs.quote.by} · {cs.quote.role}
          </cite>
        </blockquote>
      </div>
    </section>
  );
}

export function NextProject({ next }: { next: CaseStudy }) {
  return (
    <section className="section-sm" style={{ background: "#fff" }}>
      <div className="wrap-wide" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <Link href={`/work/${next.slug}`} style={{ display: "block" }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Next project</div>
          <div className="display" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", letterSpacing: "-0.02em" }}>
            {next.title} <span style={{ color: "var(--accent)" }}>→</span>
          </div>
        </Link>
        <a href="/#cta" className="btn btn-primary">
          Book a free call
          <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add the responsive rule to `app/globals.css`** inside the existing `@media (max-width: 960px)` block:

```css
  .case-story-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
  .case-story-grid > div { order: initial !important; }
```

- [ ] **Step 4: Verify** — `npm run build` passes.

- [ ] **Step 5: Commit** — `git commit -m "feat: case-study page components with image-slot fallbacks"`

---

### Task 6: Routes — /work/[slug], per-slug OG image, /work index

**Files:**
- Create: `app/work/[slug]/page.tsx`
- Create: `app/work/[slug]/opengraph-image.tsx`
- Create: `app/work/page.tsx`

- [ ] **Step 1: Create `app/work/[slug]/page.tsx`:**

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/CTA";
import { CASE_STUDIES, getCaseStudy } from "@/content/work";
import { CaseHero, CaseStory, CaseQuoteBand, NextProject } from "@/components/work/CasePageSections";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — ${cs.client} case study | Buidly`,
    description: cs.summary,
    alternates: { canonical: `https://buidly.com/work/${cs.slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const next = getCaseStudy(cs.next)!;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${cs.title} — ${cs.client} case study`,
    description: cs.summary,
    author: { "@type": "Organization", name: "Buidly", url: "https://buidly.com" },
    publisher: { "@type": "Organization", name: "Buidly", url: "https://buidly.com" },
    mainEntityOfPage: `https://buidly.com/work/${cs.slug}`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Work", item: "https://buidly.com/work" },
      { "@type": "ListItem", position: 2, name: cs.title, item: `https://buidly.com/work/${cs.slug}` },
    ],
  };

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Navbar />
      <main id="main">
        <CaseHero cs={cs} />
        <CaseStory cs={cs} />
        <CaseQuoteBand cs={cs} />
        <NextProject next={next} />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Create `app/work/[slug]/opengraph-image.tsx`:**

```tsx
import { ImageResponse } from "next/og";
import { getCaseStudy } from "@/content/work";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Buidly case study";

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "linear-gradient(135deg, #0b80ef 0%, #4db8ff 100%)", display: "flex" }} />
            <div style={{ display: "flex", fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em" }}>buidly</div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,0.55)" }}>Case study · {cs?.client ?? "Buidly"}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}>{cs?.title ?? "Our work"}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#4db8ff" }}>{cs?.tagline ?? ""}</div>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 24, color: "rgba(255,255,255,0.7)" }}>
          {(cs?.metrics ?? []).map((m) => (
            <div key={m.label} style={{ display: "flex" }}>
              {m.value} {m.label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
```

- [ ] **Step 3: Create `app/work/page.tsx`:**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/CTA";
import { CASE_STUDIES } from "@/content/work";
import CaseImageSlot from "@/components/work/CaseImageSlot";

export const metadata: Metadata = {
  title: "Work — Buidly case studies",
  description:
    "Production infrastructure for Mysten Labs, OneFinity, and Claynosaurz. Real projects, real metrics, zero security incidents.",
  alternates: { canonical: "https://buidly.com/work" },
};

export default function WorkIndexPage() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        <section style={{ background: "linear-gradient(180deg, #061b39 0%, #03142d 100%)", color: "#fff", padding: "160px 0 80px", position: "relative", overflow: "hidden" }}>
          <div className="blueprint-dark pattern-optional" style={{ position: "absolute", inset: 0, opacity: 0.7 }} />
          <div className="wrap-wide" style={{ position: "relative" }}>
            <div className="eyebrow on-dark" style={{ marginBottom: 20 }}>Selected work</div>
            <h1 className="display" style={{ color: "#fff", marginTop: 0, marginBottom: 20, fontSize: "clamp(44px, 6vw, 88px)" }}>
              Production code.
              <br />
              Real <span className="italic" style={{ color: "var(--blue-bright)" }}>outcomes.</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: "rgba(255,255,255,.7)", maxWidth: 560, margin: 0 }}>
              Three representative projects. The rest — and the ones under NDA — come up on the call.
            </p>
          </div>
        </section>

        <section className="section-sm" style={{ background: "var(--bg-tint)" }}>
          <div className="wrap-wide" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                href={`/work/${cs.slug}`}
                style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-card)", overflow: "hidden", display: "flex", flexDirection: "column" }}
              >
                <CaseImageSlot image={cs.heroImage} accent={cs.accent} />
                <div style={{ padding: "24px 28px 28px" }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--fg3)", letterSpacing: ".1em", marginBottom: 10 }}>
                    {cs.client.toUpperCase()} · {cs.chain.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.02em", marginBottom: 8 }}>{cs.title}</div>
                  <p style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--fg3)", margin: "0 0 16px" }}>{cs.summary}</p>
                  <div style={{ display: "flex", gap: 16 }}>
                    {cs.metrics.map((m) => (
                      <div key={m.label}>
                        <div style={{ fontSize: 18, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.02em" }}>{m.value}</div>
                        <div className="mono" style={{ fontSize: 9, color: "var(--fg3)", letterSpacing: ".06em" }}>{m.label.toUpperCase()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
```

**Navbar note:** `Navbar` renders white text until scroll — both new pages open with the dark hero, so this works unchanged. Its internal links (`#services` etc.) resolve to the homepage only; update them to `/#services` form in Step 4.

- [ ] **Step 4: Make Navbar links work from subpages.** In `components/Navbar.tsx`, change the logo link `href="#top"` → `href="/#top"`, the nav map `href={`#${item.toLowerCase()}`}` → `href={`/#${item.toLowerCase()}`}`, and the Book-a-call `href="#cta"` → `href="/#cta"`. (On the homepage these still anchor-scroll; from `/work/*` they navigate home first.)

- [ ] **Step 5: Verify** — `npm run build` lists `/work`, `/work/[slug]` (3 static paths), and `/work/[slug]/opengraph-image`.

- [ ] **Step 6: Commit** — `git commit -m "feat: /work index and case-study routes with per-study OG images"`

---

### Task 7: TrustBar real logos

**Files:**
- Modify: `components/TrustBar.tsx:4-15` (logos array) and `:92-102` (render)

- [ ] **Step 1: Replace the `logos` array:**

```tsx
  // Missing logo SVGs — drop the file into public/assets/partners/ and add an entry here:
  //   { name: "Mysten Labs",  src: "/assets/partners/mysten-labs.svg" }
  //   { name: "Claynosaurz",  src: "/assets/partners/claynosaurz.svg" }
  //   { name: "Gameloft",     src: "/assets/partners/gameloft.svg" }
  //   { name: "Boogas",       src: "/assets/partners/boogas.svg" }
  const logos = [
    { name: "MultiversX", src: "/assets/partners/mmvx.svg" },
    { name: "xPortal", src: "/assets/partners/xportal.svg" },
    { name: "OneFinity", src: "/assets/partners/onefinity.svg" },
    { name: "Materia Prima", src: "/assets/partners/materia-prima.svg" },
    { name: "Umbrella", src: "/assets/partners/umbrella.svg" },
    { name: "OneDex", src: "/assets/partners/onedex.svg" },
    { name: "xExchange", src: "/assets/partners/xexchange.svg" },
    { name: "Midas", src: "/assets/partners/midas.svg" },
  ];
```

- [ ] **Step 2: Replace the inner text div in the marquee render** (the `<div style={{ fontSize: 16, fontWeight: 700, ... }}>{l.name}</div>`) with a logo image:

```tsx
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.src}
                    alt={l.name}
                    style={{ height: 26, width: "auto", filter: "grayscale(1) brightness(0.4)" }}
                  />
```

(Plain `<img>` is correct here: local SVGs, no optimization gain from `next/image`, and the marquee duplicates the list.)

- [ ] **Step 3: Visual check the filter.** Run `npm run dev`, screenshot the TrustBar. If any logo renders too dark/invisible with `brightness(0.4)`, adjust to `grayscale(1) opacity(0.7)` — pick whichever treatment keeps all 8 legible and uniform.

- [ ] **Step 4: Verify** — `npm run build`; marquee shows 8 logos (16 rendered, list duplicated).

- [ ] **Step 5: Commit** — `git commit -m "feat: real partner logos in TrustBar marquee"`

---

### Task 8: Homepage contextual social proof + case-study links

**Files:**
- Modify: `components/Services.tsx` (type + SERVICES entries + render)
- Modify: `components/CTA.tsx` (de-risking quote)
- Modify: `components/CaseStudies.tsx` (restore links, now real)

- [ ] **Step 1: Services — add quote field.** In `components/Services.tsx`, extend the service item type (the inline type of the `SERVICES` array) with `quote?: { text: string; by: string }`, and add to the entries matched by their `solution` field:
  - "Sprint MVP" → `quote: { text: "The perfect Web3 partner, delivering beyond our expectations.", by: "Petru · Burnify" }`
  - "Custom Web & Mobile Apps" → `quote: { text: "Working with Buidly has been a game-changer for Materia Prima.", by: "Florian Pfab · Materia Prima" }`
  - "SaaS & Platform" → `quote: { text: "If you're building on Sui, Buidly is your new best friend.", by: "Adeniyi · Mysten Labs" }`
  - "Web3 & Blockchain" → `quote: { text: "One of the most needed infra modules to upgrade the MultiversX ecosystem. Big respect.", by: "Lucian Mincu · Co-Founder, MultiversX" }`
  - "AI Integration" → no quote (do not invent one).

- [ ] **Step 2: Services — render the quote** in the detail panel, between the budget/example grid (ends `Services.tsx:346`) and the "Scope this work" CTA div (`:348`):

```tsx
                {s.quote && (
                  <blockquote
                    style={{
                      margin: "24px 0 0",
                      padding: "14px 18px",
                      borderLeft: "3px solid var(--accent)",
                      background: "#fff",
                      borderRadius: "0 8px 8px 0",
                    }}
                  >
                    <p style={{ fontSize: 13.5, lineHeight: 1.5, color: "var(--ink)", margin: "0 0 6px", fontWeight: 500 }}>
                      &ldquo;{s.quote.text}&rdquo;
                    </p>
                    <cite className="mono" style={{ fontSize: 10.5, color: "var(--fg3)", fontStyle: "normal", letterSpacing: ".02em" }}>
                      {s.quote.by}
                    </cite>
                  </blockquote>
                )}
```

- [ ] **Step 3: CTA — de-risking quote.** In `components/CTA.tsx`, directly after the Response/`< 24h` metrics grid closing tag (the `</div>` after the `.map((m, i) => ...)` block), add:

```tsx
            <blockquote style={{ margin: "28px 0 0", maxWidth: 520 }}>
              <p style={{ fontSize: 15, lineHeight: 1.5, color: "rgba(255,255,255,.75)", margin: "0 0 6px", fontStyle: "italic" }}>
                &ldquo;Buidly is the kind of best-kept-secret team I want all to myself.&rdquo;
              </p>
              <cite className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,.45)", fontStyle: "normal", letterSpacing: ".04em" }}>
                Nypam · Head of Product, Claynosaurz
              </cite>
            </blockquote>
```

- [ ] **Step 4: CaseStudies — restore real links.** In `components/CaseStudies.tsx`:
  (a) Add `slug` to `CaseData` type and each entry: `"surflux"`, `"onefinity"`, `"claynosaurz"`. Add `import Link from "next/link";`
  (b) Replace the comment `{/* "Read case study" link returns in Tier 2 when /work/[slug] routes exist */}` with:

```tsx
          <div style={{ marginTop: 32 }}>
            <Link
              href={`/work/${data.slug}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                color: "var(--ink)",
                fontWeight: 600,
                fontSize: 14,
                borderBottom: "1px solid var(--ink)",
                paddingBottom: 4,
              }}
            >
              Read case study
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
```

  (c) Replace the comment `{/* "See all projects" returns in Tier 2 when /work routes exist */}` with:

```tsx
      <div className="wrap-wide" style={{ marginTop: 48, textAlign: "center" }}>
        <Link href="/work" className="btn btn-ghost">
          See all projects
          <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </div>
```

- [ ] **Step 5: Footer — repoint Work column.** In `components/CTA.tsx` Footer `columns`, change the Work items to `{ label: "Surflux", href: "/work/surflux" }`, `{ label: "OneFinity", href: "/work/onefinity" }`, `{ label: "Claynosaurz", href: "/work/claynosaurz" }`, and add `{ label: "All projects", href: "/work" }`.

- [ ] **Step 6: Verify** — `npm run build`; `grep -rn 'href="#"' components/ app/` returns nothing.

- [ ] **Step 7: Commit** — `git commit -m "feat: contextual social proof and case-study links on homepage"`

---

### Task 9: Sitemap

**Files:**
- Modify: `app/sitemap.ts`

- [ ] **Step 1: Replace the file:**

```ts
import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://buidly.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://buidly.com/work",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...CASE_STUDIES.map((c) => ({
      url: `https://buidly.com/work/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
```

- [ ] **Step 2: Verify** — `npm run build`; then `grep -c '<url>' .next/server/app/sitemap.xml.body 2>/dev/null || true` (or curl the dev server) shows 5 URLs.

- [ ] **Step 3: Commit** — `git commit -m "feat: sitemap entries for /work routes"`

---

### Task 10: Content review checklist

**Files:**
- Create: `docs/superpowers/specs/tier2a-CONTENT-REVIEW.md`

- [ ] **Step 1: Create the checklist.** List every claim in the three content files that is NOT verbatim from the existing homepage, as unchecked boxes for Dragos. At minimum:

```markdown
# Tier 2a content review — verify before production push

Claims drafted by Claude that go beyond the existing homepage copy. Check each, edit the content file if wrong.

## Surflux (content/work/surflux.ts)
- [ ] "Every team building on Sui was solving the same problem in isolation" — fair framing of why Surflux exists?
- [ ] Stack listed as Rust, gRPC, PostgreSQL, Sui — is PostgreSQL accurate?
- [ ] "Each indexing pipeline is independently deployable and monitored" — accurate architecture claim?
- [ ] "Latency low enough for real-time trading interfaces" — was DeepBook/trading the latency driver?

## OneFinity (content/work/onefinity.ts)
- [ ] "Every contract audited before mainnet" — homepage says "audited smart contracts"; is the stronger phrasing accurate?
- [ ] "Relayer layer designed for safe failure (halt, never guess)" — accurate description?
- [ ] Stack listed as Rust, Solidity, MultiversX, Ethereum, Solana — correct?

## Claynosaurz (content/work/claynosaurz.ts)
- [ ] Stack listed as Solana, TypeScript, Redis, PostgreSQL — Redis/PostgreSQL are inferred; correct?
- [ ] "Load testing against traffic profiles well beyond projections" — did this happen?
- [ ] "Fixed, public launch date — no soft launch" — accurate?

## General
- [ ] Timeline strings on hero ("11 weeks to production", etc.) — happy with phrasing?
- [ ] /work index subline: "The rest — and the ones under NDA — come up on the call." — OK to claim NDA work?
```

- [ ] **Step 2: Commit** — `git commit -m "docs: Tier 2a content review checklist"`

---

### Task 11: Final verification

- [ ] **Step 1:** `npm run build` — clean; routes `/`, `/work`, 3 slugs, OG images all present.
- [ ] **Step 2:** `npm run dev` + browser pass: navigate homepage → "Read case study" → case page → "Next project" chain through all three → `/work` index → back home via navbar. Confirm TrustBar logos legible, service quotes render, CTA quote renders, no console errors, no dead links (`grep 'href="#"'` + click-through).
- [ ] **Step 3:** Screenshot one full case page + TrustBar for the user.
- [ ] **Step 4:** Fixup commits if needed. Do not push — user must review CONTENT-REVIEW.md first.
