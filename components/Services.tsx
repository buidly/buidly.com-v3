"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";

type Service = {
  id: string;
  num: string;
  problem: string;
  solution: string;
  desc: string;
  tags: string[];
  stat: { num: string; unit: string };
  budget: string;
  example: string;
  quote?: { text: string; by: string };
  landing: string;
};

const SERVICES: Service[] = [
  {
    id: "mvp",
    num: "01",
    problem: "You need to ship an MVP — fast, without cutting corners later.",
    solution: "Sprint MVP",
    desc: "Idea to deployed product in 4–8 weeks. Production-ready code, not a throwaway prototype. UX, engineering, and deployment in one scope.",
    tags: ["Next.js", "TypeScript", "Postgres", "Stripe", "Vercel"],
    stat: { num: "4-8", unit: "weeks" },
    budget: "€5–12K",
    example: "Burnify — shipped to production in 6 weeks",
    quote: { text: "The perfect Web3 partner, delivering beyond our expectations.", by: "Petru · Burnify" },
    landing: "/mvp",
  },
  {
    id: "custom",
    num: "02",
    problem: "Your workflow is stuck in spreadsheets. You need a tool built for it.",
    solution: "Custom Web & Mobile Apps",
    desc: "Replace spreadsheets, manual processes, or generic SaaS. Responsive web + native mobile, integrated with your existing tools.",
    tags: ["React Native", "Node", "GraphQL", "AWS", "Figma"],
    stat: { num: "25+", unit: "shipped" },
    budget: "€12–35K",
    example: "Materia Prima — board game + companion app",
    quote: { text: "Working with Buidly has been a game-changer for Materia Prima.", by: "Florian Pfab · Materia Prima" },
    landing: "/apps",
  },
  {
    id: "saas",
    num: "03",
    problem: "You're building a commercial product and users will pay monthly.",
    solution: "SaaS & Platform",
    desc: "Multi-tenant architecture, billing, auth, user management, API layer, analytics. Scale-ready from day one.",
    tags: ["Multi-tenant", "Stripe", "RBAC", "OpenAPI", "Kubernetes"],
    stat: { num: "99.98%", unit: "uptime avg" },
    budget: "€35–120K",
    example: "Surflux — data layer powering Sui dev ecosystem",
    quote: { text: "If you're building on Sui, Buidly is your new best friend.", by: "Adeniyi · Mysten Labs" },
    landing: "/saas",
  },
  {
    id: "ai",
    num: "04",
    problem: "You want AI to handle the repetitive work — chat, docs, workflows.",
    solution: "AI Integration",
    desc: "Chatbots, document processing, workflow automation with LLMs. Add AI capabilities to existing products or build new ones.",
    tags: ["OpenAI", "Anthropic", "RAG", "LangGraph", "Pinecone"],
    stat: { num: "40%", unit: "time saved" },
    budget: "€8–45K",
    example: "Support agent handling 2k+ tickets/mo for SaaS client",
    landing: "/ai",
  },
  {
    id: "web3",
    num: "05",
    problem: "You need trustless code — smart contracts, dApps, or protocol infra.",
    solution: "Web3 & Blockchain",
    desc: "Smart contracts in Rust, Move, Solidity. dApps, DeFi protocols, cross-chain infrastructure. Trusted by Mysten Labs, MultiversX.",
    tags: ["Move", "Rust", "Solidity", "Sui", "MultiversX"],
    stat: { num: "$100M+", unit: "assets secured" },
    budget: "€20–200K",
    example: "OneFinity bridge — cross-chain, $100M+ TVL",
    quote: { text: "One of the most needed infra modules to upgrade the MultiversX ecosystem. Big respect.", by: "Lucian Mincu · Co-Founder, MultiversX" },
    landing: "/web3",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];

  return (
    <section id="services" className="section" style={{ background: "#fff", position: "relative" }}>
      <div className="wrap-wide">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow" style={{ marginBottom: 20 }}>What the client needs</div>
            <h2 className="display">
              Tell us your{" "}
              <span className="italic" style={{ color: "var(--accent)" }}>problem.</span>
              <br />
              We&apos;ll tell you the <span className="italic">fix.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lead">
              Every engagement starts here. Pick the scenario closest to yours — we&apos;ll show you the shape of the work, the stack, and what it costs.
            </p>
          </Reveal>
        </div>

        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr)",
            gap: 48,
            alignItems: "start",
          }}
        >
          <div role="tablist" aria-label="Services" style={{ position: "sticky", top: 120 }}>
            {SERVICES.map((svc, idx) => (
              <button
                key={svc.id}
                role="tab"
                aria-selected={active === idx}
                onClick={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "24px 0",
                  borderTop: idx === 0 ? "1px solid var(--border)" : "none",
                  borderBottom: "1px solid var(--border)",
                  background: "transparent",
                  cursor: "pointer",
                  position: "relative",
                  transition: "padding .3s var(--ease)",
                  paddingLeft: active === idx ? 16 : 0,
                }}
              >
                {active === idx && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: "calc(100% - 32px)",
                      background: "var(--accent)",
                      transition: "height .3s var(--ease)",
                    }}
                  />
                )}
                <div style={{ display: "flex", alignItems: "start", gap: 20 }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: 12,
                      color: active === idx ? "var(--accent)" : "var(--fg4)",
                      fontWeight: 500,
                      marginTop: 6,
                      letterSpacing: ".05em",
                      transition: "color .3s",
                    }}
                  >
                    {svc.num}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: active === idx ? 22 : 20,
                        fontWeight: 700,
                        color: active === idx ? "var(--ink)" : "var(--fg2)",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.25,
                        transition: "all .3s var(--ease)",
                      }}
                    >
                      {svc.problem}
                    </div>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{
                      color: active === idx ? "var(--accent)" : "var(--fg4)",
                      flexShrink: 0,
                      marginTop: 6,
                      transform: active === idx ? "translateX(4px)" : "translateX(0)",
                      transition: "all .3s var(--ease)",
                    }}
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          <div role="tabpanel" style={{ position: "sticky", top: 120 }}>
            <div
              style={{
                background: "var(--bg-tint)",
                borderRadius: "var(--radius-card)",
                padding: 40,
                border: "1px solid var(--border)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                className="pattern-optional"
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.5,
                  pointerEvents: "none",
                  backgroundImage:
                    "radial-gradient(circle, rgba(11,128,239,.08) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: 24,
                  }}
                >
                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 11,
                        color: "var(--fg3)",
                        letterSpacing: ".1em",
                        marginBottom: 6,
                      }}
                    >
                      SOLUTION {s.num}
                    </div>
                    <h3 className="display" style={{ margin: 0, fontSize: 40 }}>
                      {s.solution}
                    </h3>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontSize: 32,
                        fontWeight: 800,
                        color: "var(--accent)",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                        fontFeatureSettings: '"tnum"',
                      }}
                    >
                      {s.stat.num}
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 10,
                        color: "var(--fg3)",
                        letterSpacing: ".1em",
                        marginTop: 4,
                      }}
                    >
                      {s.stat.unit.toUpperCase()}
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: 16,
                    lineHeight: 1.6,
                    color: "var(--fg2)",
                    marginBottom: 28,
                  }}
                >
                  {s.desc}
                </p>

                <div style={{ marginBottom: 28 }}>
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      color: "var(--fg4)",
                      letterSpacing: ".12em",
                      marginBottom: 10,
                    }}
                  >
                    / STACK
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: "6px 12px",
                          background: "#fff",
                          border: "1px solid var(--border-strong)",
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 500,
                          color: "var(--ink)",
                          fontFamily: "var(--font-mono), monospace",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    borderTop: "1px solid var(--border-strong)",
                    paddingTop: 20,
                  }}
                >
                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 10,
                        color: "var(--fg4)",
                        letterSpacing: ".12em",
                        marginBottom: 6,
                      }}
                    >
                      / TYPICAL BUDGET
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)" }}>
                      {s.budget}
                    </div>
                  </div>
                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 10,
                        color: "var(--fg4)",
                        letterSpacing: ".12em",
                        marginBottom: 6,
                      }}
                    >
                      / EXAMPLE
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: "var(--ink)",
                        lineHeight: 1.4,
                      }}
                    >
                      {s.example}
                    </div>
                  </div>
                </div>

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

                <div style={{ marginTop: 28 }}>
                  <Link href={s.landing} className="btn btn-primary">
                    Scope this work
                    <svg
                      className="arrow"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
