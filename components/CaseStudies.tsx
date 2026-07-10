import Link from "next/link";
import CaseMockup from "./work/CaseMockup";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";

type Metric = { v: string; u: string };
type CaseData = {
  num: string;
  client: string;
  chain: string;
  title: string;
  tagline: string;
  desc: string;
  metrics: Metric[];
  mock: "dashboard" | "bridge" | "mobile";
  accent: string;
  quote: string;
  quoteBy: string;
  slug: string;
};

const CASES: CaseData[] = [
  {
    num: "01",
    client: "Mysten Labs",
    chain: "Sui",
    title: "Surflux",
    tagline: "The data layer for Sui Network.",
    desc: "Real-time data infrastructure powering Sui's developer ecosystem — flux streams, NFT Indexing API, DeepBook Indexing, gRPC. Built from zero in 11 weeks, now in production across 12+ major dApps.",
    metrics: [
      { v: "11", u: "weeks to prod" },
      { v: "340M+", u: "events indexed" },
      { v: "42ms", u: "p95 latency" },
    ],
    mock: "dashboard",
    accent: "#4da2ff",
    quote: '"Buidly pushing infra forward on Sui where it matters."',
    quoteBy: "George Danezis · Chief Scientist, Mysten Labs",
    slug: "surflux",
  },
  {
    num: "02",
    client: "OneFinity",
    chain: "MultiversX",
    title: "Cross-chain bridge",
    tagline: "A sovereign blockchain and bridge handling $100M+ in TVL.",
    desc: "Custom appchain + production bridge to Ethereum, Solana, MultiversX. Zero-downtime deployment, audited smart contracts, and monitoring infrastructure handling $100M+ in user assets.",
    metrics: [
      { v: "$100M+", u: "total value" },
      { v: "0", u: "incidents" },
      { v: "4", u: "chains bridged" },
    ],
    mock: "bridge",
    accent: "#e8465a",
    quote: '"The kind of infrastructure work most teams can\'t even scope, let alone ship."',
    quoteBy: "Lucian Mincu · Co-Founder, MultiversX",
    slug: "onefinity",
  },
  {
    num: "03",
    client: "Claynosaurz",
    chain: "Solana",
    title: "Popkins NFT drop",
    tagline: "NFT infrastructure at scale for one of Solana's biggest brands.",
    desc: "High-traffic minting infrastructure, backend, and real-time inventory. Zero-failure drop handling peak load from hundreds of thousands of concurrent users — every mint settled, every NFT delivered.",
    metrics: [
      { v: "180k", u: "concurrent users" },
      { v: "99.98%", u: "uptime" },
      { v: "12s", u: "mint settlement" },
    ],
    mock: "mobile",
    accent: "#14f195",
    quote: '"Buidly is the kind of best-kept-secret team I want all to myself."',
    quoteBy: "Nypam · Head of Product, Claynosaurz",
    slug: "claynosaurz",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="work"
      className="section"
      style={{ background: "var(--bg-tint)", borderTop: "1px solid var(--border)" }}
    >
      <div className="wrap-wide">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow" style={{ marginBottom: 20 }}>Selected work · 2024–2025</div>
            <h2 className="display">
              Production code.
              <br />
              Real <span className="italic" style={{ color: "var(--accent)" }}>outcomes.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lead">
              Three representative projects. The rest — and the ones under NDA — live in our portfolio. Every case study links to a longer write-up.
            </p>
          </Reveal>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {CASES.map((c, idx) => (
          <CaseStudyCard key={c.num} data={c} flip={idx % 2 === 1} />
        ))}
      </div>

      <div className="wrap-wide" style={{ marginTop: 48, textAlign: "center" }}>
        <Link href="/work" className="btn btn-ghost">
          See all projects
          <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </div>
    </section>
  );
}

function CaseStudyCard({ data, flip }: { data: CaseData; flip: boolean }) {
  return (
    <div className="wrap-wide">
      <article
        className="case-card"
        style={{
          background: "#fff",
          borderRadius: 24,
          border: "1px solid var(--border)",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: flip ? "1.05fr 1fr" : "1fr 1.05fr",
          minHeight: 540,
        }}
      >
        <div
          className="case-content"
          style={{
            padding: "56px 56px 48px",
            order: flip ? 2 : 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#fff",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
              <span className="mono" style={{ fontSize: 12, color: "var(--fg4)", letterSpacing: ".15em" }}>
                CASE / {data.num}
              </span>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 4,
                  background: data.accent + "14",
                  color: data.accent,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: ".04em",
                  fontFamily: "var(--font-mono), monospace",
                }}
              >
                {data.chain}
              </span>
              <span style={{ fontSize: 12, color: "var(--fg3)" }}>
                · Client: <b style={{ color: "var(--ink)" }}>{data.client}</b>
              </span>
            </div>

            <h3 className="display" style={{ fontSize: 48, marginBottom: 14, lineHeight: 1 }}>
              {data.title}
            </h3>
            <p
              style={{
                fontSize: 20,
                fontWeight: 500,
                color: "var(--ink)",
                margin: "0 0 16px",
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
              }}
            >
              {data.tagline}
            </p>
            <p
              style={{
                fontSize: 15,
                color: "var(--fg3)",
                lineHeight: 1.6,
                marginBottom: 32,
                maxWidth: 520,
              }}
            >
              {data.desc}
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 0,
                borderTop: "1px solid var(--border)",
                paddingTop: 24,
                marginBottom: 32,
              }}
            >
              {data.metrics.map((m, i) => (
                <div
                  key={i}
                  style={{
                    paddingRight: 16,
                    borderRight: i < 2 ? "1px solid var(--border)" : "none",
                    paddingLeft: i > 0 ? 20 : 0,
                  }}
                >
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      letterSpacing: "-0.03em",
                      color: "var(--ink)",
                      lineHeight: 1,
                      fontFeatureSettings: '"tnum"',
                    }}
                  >
                    <CountUp value={m.v} />
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      color: "var(--fg3)",
                      letterSpacing: ".08em",
                      marginTop: 6,
                    }}
                  >
                    {m.u.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>

            <blockquote
              style={{
                margin: 0,
                padding: "18px 22px",
                borderLeft: `3px solid ${data.accent}`,
                background: "var(--bg-tint)",
                borderRadius: "0 8px 8px 0",
              }}
            >
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.5,
                  color: "var(--ink)",
                  margin: "0 0 8px",
                  fontWeight: 500,
                }}
              >
                {data.quote}
              </p>
              <cite
                style={{
                  fontSize: 11.5,
                  color: "var(--fg3)",
                  fontStyle: "normal",
                  fontFamily: "var(--font-mono), monospace",
                  letterSpacing: ".02em",
                }}
              >
                {data.quoteBy}
              </cite>
            </blockquote>
          </div>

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
        </div>

        <div
          aria-hidden="true"
          style={{
            order: flip ? 1 : 2,
            background: `linear-gradient(135deg, ${data.accent}12 0%, ${data.accent}04 100%)`,
            borderLeft: flip ? "none" : "1px solid var(--border)",
            borderRight: flip ? "1px solid var(--border)" : "none",
            padding: 48,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <div
            className="pattern-optional"
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.4,
              backgroundImage: `linear-gradient(${data.accent}10 1px, transparent 1px), linear-gradient(90deg, ${data.accent}10 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />
          <CaseMockup type={data.mock} accent={data.accent} />
        </div>
      </article>
    </div>
  );
}

