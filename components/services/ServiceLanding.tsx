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
            <h2 className="eyebrow" style={{ margin: "0 0 20px" }}>What you get</h2>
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
              <h2 className="eyebrow" style={{ margin: "0 0 20px" }}>Proof</h2>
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
            <h2 className="eyebrow" style={{ margin: "0 0 20px" }}>How it works</h2>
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
            <h2 className="eyebrow" style={{ margin: "0 0 20px" }}>Questions</h2>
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
