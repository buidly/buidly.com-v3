import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/CTA";
import { CASE_STUDIES } from "@/content/work";
import CaseImageSlot from "@/components/work/CaseImageSlot";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Work — Buidly case studies",
  description:
    "Production infrastructure for Mysten Labs, OneFinity, and Claynosaurz. Real projects, real metrics, zero security incidents.",
  alternates: { canonical: "https://buidly.com/work" },
  openGraph: {
    title: "Work — Buidly case studies",
    description:
      "Production infrastructure for Mysten Labs, OneFinity, and Claynosaurz. Real projects, real metrics, zero security incidents.",
    url: "https://buidly.com/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work — Buidly case studies",
    description:
      "Production infrastructure for Mysten Labs, OneFinity, and Claynosaurz. Real projects, real metrics, zero security incidents.",
  },
};

export default function WorkIndexPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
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
            {CASE_STUDIES.map((cs, i) => (
              <Reveal key={cs.slug} delay={i * 100} style={{ height: "100%" }}>
                <Link
                  href={`/work/${cs.slug}`}
                  aria-label={`${cs.title} — ${cs.client} case study`}
                  className="hover-lift"
                  style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-card)", overflow: "hidden", display: "flex", flexDirection: "column", height: "100%" }}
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
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
