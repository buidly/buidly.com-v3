# Tier 2b: Service Landing Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Five dedicated, conversion-focused landing pages (`/mvp`, `/apps`, `/saas`, `/ai`, `/web3`) with single-offer messaging, honest proof, FAQ, and on-page Cal.com booking.

**Architecture:** Mirror of the shipped Tier 2a pattern — typed content files in `content/services/` + one shared `ServiceLanding` template + five thin route files. Reuses `CaseImageSlot`, `content/work` registry, Cal embed. Design system: globals.css classes + inline styles; server components except where Cal embed requires client.

**Spec:** `docs/superpowers/specs/2026-07-10-tier2b-service-landing-pages-design.md`

**Verification model:** `npm run build` per task + greps; final browser pass. No test infra.

**Honesty constraints (hard rules for every task):** Quotes verbatim from existing testimonials only. Proof links only where a real case page exists (saas→surflux, web3→onefinity). No invented metrics, timelines, or FAQ claims — every drafted sentence traces to existing site copy; anything softer goes in the content-review checklist (Task 7).

---

### Task 1: Shared site constants + content types

**Files:**
- Create: `content/site.ts`
- Modify: `components/CTA.tsx` (import CAL_LINK instead of local const)
- Create: `content/services/types.ts`

- [ ] **Step 1: `content/site.ts`:**

```ts
// Cal.com handle for the discovery-call event. Update if the team uses a
// different handle or a per-event link (e.g. "buidly/intro").
export const CAL_LINK = "buidly";
```

- [ ] **Step 2: CTA.tsx** — delete its local `const CAL_LINK = "buidly";` (and the comment above it) and add `import { CAL_LINK } from "@/content/site";`.

- [ ] **Step 3: `content/services/types.ts`:**

```ts
export type ServiceFAQ = { q: string; a: string };
export type ServiceDeliverable = { title: string; detail: string };

export type ServiceLandingContent = {
  slug: "mvp" | "apps" | "saas" | "ai" | "web3";
  name: string;
  /** Hero h1 — problem-first, verbatim from the homepage service card. */
  problem: string;
  /** Hero subline — the solution sentence. */
  solution: string;
  budget: string;
  /** Honest timeline/assurance chip (only site-backed facts). */
  timeline: string;
  deliverables: ServiceDeliverable[];
  /** Only set when a real /work page exists. */
  caseStudySlug?: "surflux" | "onefinity" | "claynosaurz";
  /** Stat-only proof (used by ai). */
  proofStat?: { value: string; label: string };
  /** Verbatim from existing testimonials. */
  quote?: { text: string; by: string };
  faq: ServiceFAQ[];
  metaTitle: string;
  metaDescription: string;
};
```

- [ ] **Step 4: Verify** — `npm run build` passes.
- [ ] **Step 5: Commit** — `git commit -m "refactor: shared CAL_LINK, service landing content types"` (NO trailers of any kind.)

---

### Task 2: Content files — mvp, apps

**Files:** Create `content/services/mvp.ts`, `content/services/apps.ts`

- [ ] **Step 1: `content/services/mvp.ts`:**

```ts
import type { ServiceLandingContent } from "./types";

export const mvp: ServiceLandingContent = {
  slug: "mvp",
  name: "Sprint MVP",
  problem: "You need to ship an MVP — fast, without cutting corners later.",
  solution:
    "A production-ready first version, built by senior engineers in weeks — architecture, security, and scale built in from day one.",
  budget: "€5–12K",
  timeline: "Burnify shipped to production in 6 weeks",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Design before code", detail: "UX flows, Figma prototype, and a system diagram you approve before we write a line of code." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real product, not a status email." },
    { title: "Launch, not a prototype", detail: "Production deploy with monitoring and a runbook. Your product ships." },
  ],
  quote: { text: "The perfect Web3 partner, delivering beyond our expectations.", by: "Petru · Burnify" },
  faq: [
    { q: "How fast can we start?", a: "First call is free and usually happens within days. You get a fixed scope, timeline, and quote within 48 hours of it — then we start." },
    { q: "What does it cost?", a: "Typical Sprint MVP budgets run €5–12K. The quote is fixed before we write code, so the number you approve is the number you pay." },
    { q: "Will I have to rebuild it later?", a: "No — that's the point of senior engineers. Architecture, security, and scale are built in from day one, so the MVP is the foundation, not a throwaway." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, of a deployable build. You watch the real product take shape instead of reading status emails." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration on real user feedback — launch and support is a standing stage of our process, not an afterthought." },
  ],
  metaTitle: "Sprint MVP — production-ready in weeks | Buidly",
  metaDescription: "Ship your MVP fast without cutting corners: fixed scope in 48h, senior engineers, weekly demos, €5–12K typical budget.",
};
```

- [ ] **Step 2: `content/services/apps.ts`:**

```ts
import type { ServiceLandingContent } from "./types";

export const apps: ServiceLandingContent = {
  slug: "apps",
  name: "Custom Web & Mobile Apps",
  problem: "Your workflow is stuck in spreadsheets. You need a tool built for it.",
  solution:
    "Custom web and mobile applications shaped around how your team actually works — designed, built, and shipped by senior engineers.",
  budget: "€12–35K",
  timeline: "Fixed scope and quote within 48 hours",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Design before code", detail: "UX flows, Figma prototype, and a system diagram you approve before we write a line of code." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real product, not a status email." },
    { title: "Launch, not a prototype", detail: "Production deploy with monitoring and a runbook. Your product ships." },
  ],
  quote: { text: "Working with Buidly has been a game-changer for Materia Prima.", by: "Florian Pfab · Materia Prima" },
  faq: [
    { q: "We're not a software company — is that a problem?", a: "It's the normal case. Materia Prima is a board game company; we built their companion app. You bring the workflow knowledge, we bring the engineering." },
    { q: "What does it cost?", a: "Typical custom app budgets run €12–35K, with a fixed quote agreed before any code is written." },
    { q: "Web, mobile, or both?", a: "Whatever the workflow needs — we ship web, iOS, and Android, and the architecture is decided together in the design stage before you commit." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, of a deployable build." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration on real user feedback — launch and support is a standing stage of our process." },
  ],
  metaTitle: "Custom Web & Mobile Apps — built for your workflow | Buidly",
  metaDescription: "Replace the spreadsheet with a tool built for your team: Figma-first design, weekly demos, €12–35K typical budget.",
};
```

- [ ] **Step 3: Verify** — `npx tsc --noEmit` passes. **Step 4: Commit** — `git commit -m "content: mvp and apps landing pages"` (no trailers).

---

### Task 3: Content files — saas, ai, web3 + registry

**Files:** Create `content/services/saas.ts`, `content/services/ai.ts`, `content/services/web3.ts`, `content/services/index.ts`

- [ ] **Step 1: `content/services/saas.ts`:**

```ts
import type { ServiceLandingContent } from "./types";

export const saas: ServiceLandingContent = {
  slug: "saas",
  name: "SaaS & Platform",
  problem: "You're building a commercial product and users will pay monthly.",
  solution:
    "Multi-tenant SaaS platforms engineered for paying customers — billing, reliability, and scale handled by senior engineers.",
  budget: "€35–120K",
  timeline: "Surflux went from zero to production in 11 weeks",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Architecture first", detail: "Stack decisions, system diagram, and a Figma prototype approved before build starts." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real product, not a status email." },
    { title: "Production-grade launch", detail: "Deploy, monitoring, runbook, and iteration on real usage — infrastructure your customers can pay for." },
  ],
  caseStudySlug: "surflux",
  quote: { text: "If you're building on Sui, Buidly is your new best friend.", by: "Adeniyi · Mysten Labs" },
  faq: [
    { q: "Can you handle production scale?", a: "Surflux indexes 340M+ events at 42ms p95 latency across 12+ production dApps. Scale is an architecture decision we make on day one, not a retrofit." },
    { q: "What does it cost?", a: "Typical SaaS builds run €35–120K depending on scope, fixed-quoted before code." },
    { q: "How long until customers can use it?", a: "Surflux went from zero to production in 11 weeks. Your timeline is fixed with your scope within 48 hours of the first call." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, of a deployable build." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration on real user feedback — launch and support is a standing stage of our process." },
  ],
  metaTitle: "SaaS & Platform development — built for paying users | Buidly",
  metaDescription: "Commercial-grade SaaS from senior engineers: architecture first, weekly demos, proven at 340M+ events indexed. €35–120K typical.",
};
```

- [ ] **Step 2: `content/services/ai.ts`:**

```ts
import type { ServiceLandingContent } from "./types";

export const ai: ServiceLandingContent = {
  slug: "ai",
  name: "AI Integration",
  problem: "You want AI to handle the repetitive work — chat, docs, workflows.",
  solution:
    "LLM, RAG, and automation systems wired into your product and your workflows — built to production standards, not demo-ware.",
  budget: "€8–45K",
  timeline: "Fixed scope and quote within 48 hours",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Design before code", detail: "Workflow mapping and a technical blueprint you approve before we write a line of code." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real system on your real data." },
    { title: "Launch, not a prototype", detail: "Production deploy with monitoring and a runbook — an agent that keeps working after the demo." },
  ],
  proofStat: { value: "2k+", label: "support tickets/mo handled by an agent we built for a SaaS client" },
  faq: [
    { q: "What can the AI actually take over?", a: "Repetitive, well-scoped work first: support chat, document processing, internal workflows. Our support agent for a SaaS client handles 2k+ tickets a month." },
    { q: "What does it cost?", a: "Typical AI integration budgets run €8–45K depending on scope, fixed-quoted before code." },
    { q: "Which stack do you use?", a: "LLM, RAG, and automation tooling chosen per problem during the design stage — you approve the technical blueprint before build starts." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, on real data." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration — launch and support is a standing stage of our process." },
  ],
  metaTitle: "AI Integration — LLM, RAG & automation in production | Buidly",
  metaDescription: "AI that handles the repetitive work: support, docs, workflows. Production-grade, 2k+ tickets/mo proven. €8–45K typical.",
};
```

- [ ] **Step 3: `content/services/web3.ts`:**

```ts
import type { ServiceLandingContent } from "./types";

export const web3: ServiceLandingContent = {
  slug: "web3",
  name: "Web3 & Blockchain",
  problem: "You need trustless code — smart contracts, dApps, or protocol infra.",
  solution:
    "Protocol-grade Web3 engineering across Move, Rust, and Solidity — from smart contracts to cross-chain infrastructure holding nine figures.",
  budget: "€20–200K",
  timeline: "$100M+ secured across 4 chains, zero incidents",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Architecture first", detail: "Technical blueprint and stack decisions (Move, Rust, Solidity) approved before build starts." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real system, not a status email." },
    { title: "Audited, monitored, live", detail: "Audited smart contracts, monitoring infrastructure, and zero-downtime deployment — the OneFinity bridge standard." },
  ],
  caseStudySlug: "onefinity",
  quote: { text: "The kind of infrastructure work most teams can't even scope, let alone ship.", by: "Lucian Mincu · Co-Founder, MultiversX" },
  faq: [
    { q: "Have you handled real value before?", a: "The OneFinity bridge we built holds $100M+ in TVL across 4 chains with zero security incidents. Our company-wide record is zero incidents across 25+ products." },
    { q: "Which chains and languages?", a: "Move, Rust, and Solidity — production work across Sui, MultiversX, Solana, and Ethereum." },
    { q: "What does it cost?", a: "Web3 scopes vary widely: €20–200K, fixed-quoted after the discovery call." },
    { q: "Are the contracts audited?", a: "The OneFinity bridge shipped with audited smart contracts and monitoring infrastructure; audit scope for your project is fixed during the design stage." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration — launch and support is a standing stage of our process." },
  ],
  metaTitle: "Web3 & Blockchain development — protocol-grade | Buidly",
  metaDescription: "Smart contracts, dApps, protocol infra in Move/Rust/Solidity. $100M+ secured, zero incidents. €20–200K typical.",
};
```

- [ ] **Step 4: `content/services/index.ts`:**

```ts
import type { ServiceLandingContent } from "./types";
import { CASE_STUDIES } from "@/content/work";
import { mvp } from "./mvp";
import { apps } from "./apps";
import { saas } from "./saas";
import { ai } from "./ai";
import { web3 } from "./web3";

export const SERVICE_LANDINGS: ServiceLandingContent[] = [mvp, apps, saas, ai, web3];

export function getServiceLanding(slug: string): ServiceLandingContent | undefined {
  return SERVICE_LANDINGS.find((s) => s.slug === slug);
}

// Fail at module load (build time) if a proof link points at a missing case study.
for (const s of SERVICE_LANDINGS) {
  if (s.caseStudySlug && !CASE_STUDIES.some((c) => c.slug === s.caseStudySlug)) {
    throw new Error(`Service "${s.slug}" references unknown case study "${s.caseStudySlug}"`);
  }
}
```

- [ ] **Step 5: Verify** — `npm run build` passes. **Step 6: Commit** — `git commit -m "content: saas, ai, web3 landing pages + registry"` (no trailers).

---

### Task 4: ServiceLanding template

**Files:**
- Create: `components/services/ServiceLanding.tsx`

This is a server component EXCEPT the Cal embed — so the booking section is a small client component in the same file? No: Next.js requires client components in their own file. Create TWO files:
- `components/services/BookingSection.tsx` (client, owns the Cal embed)
- `components/services/ServiceLanding.tsx` (server, composes everything)

- [ ] **Step 1: `components/services/BookingSection.tsx`:**

```tsx
"use client";

import Cal from "@calcom/embed-react";
import { CAL_LINK } from "@/content/site";

export default function BookingSection() {
  return (
    <section
      id="book"
      style={{
        background: "linear-gradient(180deg, #061b39 0%, #03142d 100%)",
        color: "#fff",
        padding: "96px 0 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="blueprint-dark pattern-optional" style={{ position: "absolute", inset: 0, opacity: 0.7 }} />
      <div className="wrap" style={{ position: "relative", maxWidth: 1100 }}>
        <div className="eyebrow on-dark" style={{ marginBottom: 16 }}>Book a discovery call</div>
        <h2 className="display" style={{ color: "#fff", marginTop: 0, marginBottom: 16, fontSize: "clamp(32px, 4vw, 56px)" }}>
          Let&apos;s scope it — <span className="italic" style={{ color: "var(--blue-bright)" }}>free.</span>
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.55, color: "rgba(255,255,255,.7)", maxWidth: 560, marginBottom: 32 }}>
          30 minutes, free, no sales pitch. You describe the problem. We tell you how we&apos;d approach it, what it costs, and when it ships — whether you hire us or not.
        </p>
        <div
          style={{
            borderRadius: 16,
            overflow: "hidden",
            minHeight: 420,
            background: "rgba(255,255,255,.02)",
            border: "1px solid rgba(255,255,255,.1)",
          }}
        >
          <Cal calLink={CAL_LINK} config={{ theme: "dark", layout: "month_view" }} style={{ width: "100%", height: "100%" }} />
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,.55)", marginTop: 16 }}>
          Prefer async? Email{" "}
          <a href="mailto:hello@buidly.com" style={{ color: "var(--blue-bright)", textDecoration: "underline" }}>
            hello@buidly.com
          </a>{" "}
          with your brief.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: `components/services/ServiceLanding.tsx`:**

```tsx
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/CTA";
import CaseImageSlot from "@/components/work/CaseImageSlot";
import BookingSection from "./BookingSection";
import { getCaseStudy } from "@/content/work";
import type { ServiceLandingContent } from "@/content/services/types";

const PROCESS_STEPS = [
  { n: "01", name: "Discovery", time: "1–2 days" },
  { n: "02", name: "Design & architecture", time: "3–5 days" },
  { n: "03", name: "Build", time: "3–8 weeks" },
  { n: "04", name: "Launch & support", time: "ongoing" },
];

export default function ServiceLanding({ service }: { service: ServiceLandingContent }) {
  const cs = service.caseStudySlug ? getCaseStudy(service.caseStudySlug) : undefined;

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        {/* 1 · Hero */}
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
              SERVICES / {service.name.toUpperCase()}
            </div>
            <h1 className="display" style={{ color: "#fff", marginTop: 0, marginBottom: 20, fontSize: "clamp(38px, 5vw, 72px)", maxWidth: 980 }}>
              {service.problem}
            </h1>
            <p style={{ fontSize: 20, lineHeight: 1.5, color: "rgba(255,255,255,.75)", maxWidth: 640, marginBottom: 32 }}>
              {service.solution}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
              <span className="chip on-dark" style={{ gap: 0 }}>{service.budget} typical</span>
              <span className="chip on-dark" style={{ gap: 0 }}>{service.timeline}</span>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#book" className="btn btn-dark">
                Book a free 30-min call
                <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a href="mailto:hello@buidly.com" className="btn btn-on-dark">hello@buidly.com</a>
            </div>
          </div>
        </section>

        {/* 2 · What you get */}
        <section className="section-sm" style={{ background: "#fff" }}>
          <div className="wrap-wide">
            <div className="eyebrow" style={{ marginBottom: 20 }}>What you get</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
              {service.deliverables.map((d) => (
                <div key={d.title} style={{ border: "1px solid var(--border)", borderRadius: "var(--radius-card)", padding: "24px 24px 28px", background: "var(--bg-tint)" }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.01em", marginBottom: 8 }}>{d.title}</div>
                  <p className="body" style={{ margin: 0, fontSize: 14.5 }}>{d.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 · Proof */}
        {(cs || service.proofStat || service.quote) && (
          <section className="section-sm" style={{ background: "var(--bg-tint)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
            <div className="wrap-wide">
              <div className="eyebrow" style={{ marginBottom: 20 }}>Proof</div>
              <div style={{ display: "grid", gridTemplateColumns: cs ? "1.2fr 1fr" : "1fr", gap: 40, alignItems: "center" }} className={cs ? "case-story-grid" : undefined}>
                {cs && (
                  <Link href={`/work/${cs.slug}`} aria-label={`${cs.title} — ${cs.client} case study`} style={{ display: "block", background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-card)", overflow: "hidden" }}>
                    <CaseImageSlot image={cs.heroImage} accent={cs.accent} />
                    <div style={{ padding: "20px 24px 24px" }}>
                      <div className="mono" style={{ fontSize: 11, color: "var(--fg3)", letterSpacing: ".1em", marginBottom: 8 }}>
                        {cs.client.toUpperCase()} · {cs.chain.toUpperCase()}
                      </div>
                      <div style={{ fontSize: 21, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.02em", marginBottom: 12 }}>{cs.title}</div>
                      <div style={{ display: "flex", gap: 18 }}>
                        {cs.metrics.map((m) => (
                          <div key={m.label}>
                            <div style={{ fontSize: 17, fontWeight: 800, color: "var(--ink)" }}>{m.value}</div>
                            <div className="mono" style={{ fontSize: 9, color: "var(--fg3)", letterSpacing: ".06em" }}>{m.label.toUpperCase()}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: 14, fontSize: 13.5, fontWeight: 600, color: "var(--accent)" }}>Read case study →</div>
                    </div>
                  </Link>
                )}
                <div>
                  {service.proofStat && (
                    <div style={{ marginBottom: service.quote ? 24 : 0 }}>
                      <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-0.03em", color: "var(--ink)", lineHeight: 1 }}>{service.proofStat.value}</div>
                      <div className="body" style={{ marginTop: 8, maxWidth: 420 }}>{service.proofStat.label}</div>
                    </div>
                  )}
                  {service.quote && (
                    <blockquote style={{ margin: 0, borderLeft: "3px solid var(--accent)", paddingLeft: 22 }}>
                      <p style={{ fontSize: 19, lineHeight: 1.45, color: "var(--ink)", fontWeight: 500, margin: "0 0 10px" }}>
                        &ldquo;{service.quote.text}&rdquo;
                      </p>
                      <cite className="mono" style={{ fontSize: 11.5, color: "var(--fg3)", fontStyle: "normal", letterSpacing: ".03em" }}>
                        {service.quote.by}
                      </cite>
                    </blockquote>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4 · Process strip */}
        <section className="section-sm" style={{ background: "#fff" }}>
          <div className="wrap-wide">
            <div className="eyebrow" style={{ marginBottom: 20 }}>How it works</div>
            <div className="process-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
              {PROCESS_STEPS.map((p) => (
                <div key={p.n} style={{ borderTop: "2px solid var(--border-strong)", paddingTop: 16 }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--accent)", letterSpacing: ".1em", marginBottom: 6 }}>{p.n}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>{p.name}</div>
                  <div className="mono" style={{ fontSize: 11, color: "var(--fg3)" }}>{p.time}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 · FAQ */}
        <section className="section-sm" style={{ background: "var(--bg-tint)", borderTop: "1px solid var(--border)" }}>
          <div className="wrap" style={{ maxWidth: 860 }}>
            <div className="eyebrow" style={{ marginBottom: 20 }}>Questions</div>
            {service.faq.map((f) => (
              <details key={f.q} style={{ borderBottom: "1px solid var(--border)", padding: "18px 0" }}>
                <summary style={{ fontSize: 16.5, fontWeight: 600, color: "var(--ink)", cursor: "pointer", listStylePosition: "outside" }}>
                  {f.q}
                </summary>
                <p className="body" style={{ margin: "12px 0 0", paddingLeft: 0 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 6 · Booking */}
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Verify** — `npm run build` passes (nothing imports it yet; proves typecheck).
- [ ] **Step 4: Commit** — `git commit -m "feat: ServiceLanding template with on-page booking"` (no trailers).

---

### Task 5: Five routes + sitemap + JSON-LD

**Files:** Create `app/mvp/page.tsx`, `app/apps/page.tsx`, `app/saas/page.tsx`, `app/ai/page.tsx`, `app/web3/page.tsx`; Modify `app/sitemap.ts`

- [ ] **Step 1: Route file pattern** — create all five; each is identical apart from the imported content object. `app/mvp/page.tsx`:

```tsx
import type { Metadata } from "next";
import ServiceLanding from "@/components/services/ServiceLanding";
import { mvp as service } from "@/content/services/mvp";

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: `https://buidly.com/${service.slug}` },
  openGraph: {
    title: service.metaTitle,
    description: service.metaDescription,
    url: `https://buidly.com/${service.slug}`,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: service.metaTitle, description: service.metaDescription },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.metaDescription,
  provider: { "@type": "Organization", name: "Buidly", url: "https://buidly.com" },
  url: `https://buidly.com/${service.slug}`,
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceLanding service={service} />
    </>
  );
}
```

For the other four files change ONLY the import line: `{ apps as service } from "@/content/services/apps"`, `{ saas as service }...`, `{ ai as service }...`, `{ web3 as service }...`.

- [ ] **Step 2: sitemap.ts** — add after the /work entries:

```ts
    ...SERVICE_LANDINGS.map((s) => ({
      url: `https://buidly.com/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
```

with `import { SERVICE_LANDINGS } from "@/content/services";` added at top.

- [ ] **Step 3: Verify** — `npm run build` lists all 5 routes as static; sitemap now has 10 URLs (`next start` + `grep -c "<loc>"`).
- [ ] **Step 4: Commit** — `git commit -m "feat: five service landing pages with JSON-LD and sitemap entries"` (no trailers).

---

### Task 6: Homepage + footer integration

**Files:** Modify `components/Services.tsx`, `components/CTA.tsx` (Footer)

- [ ] **Step 1: Services.tsx** — the detail panel's "Scope this work" button (`<a href="#cta" className="btn btn-primary">`) becomes a per-service landing link. Add a `landing` field to the service items type + entries: mvp→"/mvp", custom apps→"/apps", saas→"/saas", ai→"/ai", web3→"/web3" (match by `solution` string as before), then change the CTA to `<Link href={s.landing} className="btn btn-primary">` (`import Link from "next/link"`). Label unchanged.

- [ ] **Step 2: Footer (CTA.tsx)** — Services column items repoint from `/#services` to the landing pages:
  MVP & Launch→`/mvp`, Custom Apps→`/apps`, SaaS→`/saas`, AI Integration→`/ai`, Web3→`/web3`. (They already render via next/link for `/`-prefixed hrefs.)

- [ ] **Step 3: Verify** — `npm run build`; `grep -n 'href="#cta"' components/Services.tsx` returns nothing.
- [ ] **Step 4: Commit** — `git commit -m "feat: route homepage service CTAs and footer to landing pages"` (no trailers).

---

### Task 7: Content review checklist

**Files:** Create `docs/superpowers/specs/tier2b-CONTENT-REVIEW.md`

- [ ] **Step 1:** List every drafted claim per service (hero sublines, deliverable phrasings, all FAQ answers, timeline chips) as checkboxes, in the style of tier2a-CONTENT-REVIEW.md. Include: (a) "Burnify shipped in 6 weeks" used as mvp timeline chip; (b) saas subline's "billing" mention (not site-backed — flag or remove); (c) web3 FAQ audit phrasing; (d) ai proof stat phrasing. **Step 2:** Commit — `git commit -m "docs: Tier 2b content review checklist"` (no trailers).

---

### Task 8: Final verification + review

- [ ] **Step 1:** `npm run build` clean; route list has `/mvp /apps /saas /ai /web3` static.
- [ ] **Step 2:** Browser pass: `/mvp` in full (hero, deliverables, proof-quote, process, FAQ open/close via keyboard, Cal embed renders at #book); spot-check `/saas` (case-study proof card) and `/ai` (stat-only proof). Screenshots for the user.
- [ ] **Step 3:** Whole-branch final review (integration seams: content→template→routes→sitemap; footer/nav from landing pages; no dead links; no regressions to / and /work).
- [ ] **Step 4:** Fixups; do not push until user reviews tier2b-CONTENT-REVIEW.md (unless user says otherwise).
