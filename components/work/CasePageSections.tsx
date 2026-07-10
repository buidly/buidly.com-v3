import Link from "next/link";
import type { CaseStudy } from "@/content/work/types";
import CaseImageSlot from "./CaseImageSlot";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";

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
      <div className="wrap-wide hero-stagger" style={{ position: "relative" }}>
        <div className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,.5)", letterSpacing: ".15em", marginBottom: 20 }}>
          WORK / {cs.chain.toUpperCase()} · CLIENT: {cs.client.toUpperCase()}
        </div>
        <h1 className="display" style={{ color: "#fff", marginTop: 0, marginBottom: 20, fontSize: "clamp(44px, 6.5vw, 92px)" }}>
          {cs.title}
        </h1>
        <p style={{ fontSize: 21, lineHeight: 1.5, color: "rgba(255,255,255,.75)", maxWidth: 640, marginBottom: 36 }}>{cs.tagline}</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
          {[...cs.sector, ...cs.stack].map((t, i) => (
            <span key={`${t}-${i}`} className="chip on-dark" style={{ gap: 0 }}>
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
              <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1, fontFeatureSettings: '"tnum"' }}>
                <CountUp value={m.value} />
              </div>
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
        <Reveal>
          <CaseImageSlot image={cs.heroImage} accent={cs.accent} />
        </Reveal>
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
              <Reveal>
                <div className="eyebrow" style={{ marginBottom: 16 }}>{`0${i + 1}`}</div>
                <h2 className="display" style={{ fontSize: "clamp(26px, 2.6vw, 36px)", letterSpacing: "-0.02em", lineHeight: 1.1, marginTop: 0, marginBottom: 16 }}>
                  {s.heading}
                </h2>
                <p className="body" style={{ margin: 0 }}>{s.body}</p>
              </Reveal>
            </div>
            {s.image && (
              <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
                <Reveal delay={120}>
                  <CaseImageSlot image={s.image} accent={cs.accent} />
                </Reveal>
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
        <Reveal>
          <blockquote style={{ margin: 0, borderLeft: `3px solid ${cs.accent}`, paddingLeft: 28 }}>
            <p style={{ fontSize: "clamp(20px, 2vw, 28px)", lineHeight: 1.4, color: "var(--ink)", fontWeight: 500, margin: "0 0 16px", letterSpacing: "-0.01em" }}>
              &ldquo;{cs.quote.text}&rdquo;
            </p>
            <cite className="mono" style={{ fontSize: 12, color: "var(--fg3)", fontStyle: "normal", letterSpacing: ".04em" }}>
              {cs.quote.by} · {cs.quote.role}
            </cite>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

export function NextProject({ next }: { next: CaseStudy }) {
  return (
    <section className="section-sm" style={{ background: "#fff" }}>
      <Reveal>
        <div className="wrap-wide" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <Link href={`/work/${next.slug}`} className="next-link" style={{ display: "block" }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Next project</div>
            <div className="display" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", letterSpacing: "-0.02em" }}>
              {next.title} <span className="arrow-char" style={{ color: "var(--accent)" }}>→</span>
            </div>
          </Link>
          <a href="/#cta" className="btn btn-primary">
            Book a free call
            <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
