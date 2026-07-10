"use client";

import Cal from "@calcom/embed-react";
import Link from "next/link";
import BuidlyMark from "./BuidlyMark";

// Cal.com handle for the discovery-call event. Update if the team uses a
// different handle or a per-event link (e.g. "buidly/intro").
const CAL_LINK = "buidly";

export function CTA() {
  return (
    <section
      id="cta"
      style={{
        background: "linear-gradient(180deg, #061b39 0%, #03142d 100%)",
        color: "#fff",
        padding: "120px 0 100px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="blueprint-dark pattern-optional" style={{ position: "absolute", inset: 0, opacity: 0.7 }} />
      <div
        style={{
          position: "absolute",
          top: "-30%",
          left: "-10%",
          width: "70%",
          height: "120%",
          background: "radial-gradient(ellipse at center, rgba(11,128,239,.28) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-30%",
          right: "-10%",
          width: "60%",
          height: "90%",
          background: "radial-gradient(ellipse at center, rgba(232,70,90,.14) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />

      <div className="wrap-wide" style={{ position: "relative" }}>
        <div
          className="cta-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <div className="chip on-dark" style={{ marginBottom: 28 }}>
              <span className="dot" />
              Replies within 24 hours
            </div>

            <h2 className="display" style={{ color: "#fff", marginTop: 0, marginBottom: 28 }}>
              Let&apos;s figure out
              <br />
              if we&apos;re a <span className="italic" style={{ color: "var(--blue-bright)" }}>fit.</span>
            </h2>

            <p
              style={{
                fontSize: 19,
                lineHeight: 1.55,
                color: "rgba(255,255,255,.7)",
                maxWidth: 560,
                marginBottom: 40,
              }}
            >
              30 minutes, free, no sales pitch. You describe the problem. We tell you how we&apos;d approach it, what it costs, and when it ships — whether you hire us or not.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 56 }}>
              <a
                href={`https://cal.com/${CAL_LINK}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                Book a free 30-min call
                <svg
                  className="arrow"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a href="mailto:hello@buidly.com" className="btn btn-on-dark">
                hello@buidly.com
              </a>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 0,
                borderTop: "1px solid rgba(255,255,255,.12)",
                paddingTop: 28,
                maxWidth: 520,
              }}
            >
              {[
                { k: "Response", v: "< 24h" },
                { k: "First call", v: "Free" },
                { k: "Locked scope", v: "48h" },
              ].map((m, i) => (
                <div
                  key={i}
                  style={{
                    paddingRight: 20,
                    borderRight: i < 2 ? "1px solid rgba(255,255,255,.08)" : "none",
                    paddingLeft: i > 0 ? 20 : 0,
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: 10.5,
                      color: "rgba(255,255,255,.45)",
                      letterSpacing: ".12em",
                      marginBottom: 6,
                    }}
                  >
                    {m.k.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>{m.v}</div>
                </div>
              ))}
            </div>

            <blockquote style={{ margin: "28px 0 0", maxWidth: 520 }}>
              <p style={{ fontSize: 15, lineHeight: 1.5, color: "rgba(255,255,255,.75)", margin: "0 0 6px", fontStyle: "italic" }}>
                &ldquo;Buidly is the kind of best-kept-secret team I want all to myself.&rdquo;
              </p>
              <cite className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,.45)", fontStyle: "normal", letterSpacing: ".04em" }}>
                Nypam · Head of Product, Claynosaurz
              </cite>
            </blockquote>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,.04)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,.12)",
              borderRadius: 20,
              padding: 32,
              boxShadow: "0 30px 80px -20px rgba(0,0,0,.5)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 22,
              }}
            >
              <div
                className="mono"
                style={{ fontSize: 10, color: "rgba(255,255,255,.5)", letterSpacing: ".15em" }}
              >
                BOOK A DISCOVERY CALL
              </div>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11,
                  color: "var(--blue-bright)",
                  fontFamily: "var(--font-mono), monospace",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--green)",
                    boxShadow: "0 0 0 3px rgba(23,178,106,.2)",
                  }}
                />
                Live availability
              </span>
            </div>

            <div
              style={{
                borderRadius: 12,
                overflow: "hidden",
                minHeight: 420,
                background: "rgba(255,255,255,.02)",
                border: "1px solid rgba(255,255,255,.06)",
              }}
            >
              <Cal
                calLink={CAL_LINK}
                config={{ theme: "dark", layout: "month_view" }}
                style={{ width: "100%", height: "100%" }}
              />
            </div>

            <div
              style={{
                marginTop: 14,
                padding: "10px 12px",
                background: "rgba(77,184,255,.08)",
                border: "1px solid rgba(77,184,255,.2)",
                borderRadius: 8,
                fontSize: 11.5,
                color: "rgba(255,255,255,.7)",
                display: "flex",
                gap: 8,
                alignItems: "start",
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                style={{ flexShrink: 0, marginTop: 2 }}
              >
                <circle cx="6" cy="6" r="5.5" stroke="var(--blue-bright)" />
                <path
                  d="M6 3v4M6 9v.01"
                  stroke="var(--blue-bright)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              Prefer async? Email{" "}
              <a href="mailto:hello@buidly.com" style={{ color: "var(--blue-bright)", textDecoration: "underline" }}>
                hello@buidly.com
              </a>{" "}
              with your brief.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const columns: { h: string; items: { label: string; href: string; external?: boolean }[] }[] = [
    {
      h: "Services",
      items: [
        { label: "MVP & Launch", href: "/#services" },
        { label: "Custom Apps", href: "/#services" },
        { label: "SaaS", href: "/#services" },
        { label: "AI Integration", href: "/#services" },
        { label: "Web3", href: "/#services" },
      ],
    },
    {
      h: "Work",
      items: [
        { label: "Surflux", href: "/work/surflux" },
        { label: "OneFinity", href: "/work/onefinity" },
        { label: "Claynosaurz", href: "/work/claynosaurz" },
        { label: "All projects", href: "/work" },
      ],
    },
    {
      h: "Company",
      items: [
        { label: "Process", href: "/#process" },
        { label: "Testimonials", href: "/#testimonials" },
      ],
    },
    {
      h: "Get in touch",
      items: [
        { label: "hello@buidly.com", href: "mailto:hello@buidly.com" },
        { label: "Book a call", href: "/#cta" },
        { label: "LinkedIn", href: "https://www.linkedin.com/company/buidly", external: true },
        { label: "Twitter / X", href: "https://x.com/buidly_", external: true },
      ],
    },
  ];

  return (
    <footer
      style={{
        background: "#03142d",
        color: "rgba(255,255,255,.6)",
        borderTop: "1px solid rgba(255,255,255,.08)",
        padding: "56px 0 32px",
      }}
    >
      <div className="wrap-wide">
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr",
            gap: 40,
            marginBottom: 48,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <BuidlyMark size={28} />
              <span
                style={{
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#fff",
                  letterSpacing: "-0.03em",
                }}
              >
                buidly
              </span>
            </div>
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.6,
                color: "rgba(255,255,255,.5)",
                maxWidth: 280,
                margin: "0 0 18px",
              }}
            >
              Senior engineering studio. Web, mobile, SaaS, AI, Web3. Built to last. Shipped in weeks.
            </p>
            <div
              className="mono"
              style={{ fontSize: 11, color: "rgba(255,255,255,.4)", letterSpacing: ".1em" }}
            >
              BUCHAREST · LISBON · REMOTE
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.h}>
              <div
                className="mono"
                style={{
                  fontSize: 10.5,
                  color: "rgba(255,255,255,.4)",
                  letterSpacing: ".14em",
                  marginBottom: 16,
                }}
              >
                {col.h.toUpperCase()}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.items.map((x) => (
                  <li key={x.label} style={{ marginBottom: 10 }}>
                    {x.href.startsWith("/") && !x.external ? (
                      <Link href={x.href} style={{ fontSize: 13.5, color: "rgba(255,255,255,.7)" }}>
                        {x.label}
                      </Link>
                    ) : (
                      <a
                        href={x.href}
                        target={x.external ? "_blank" : undefined}
                        rel={x.external ? "noopener noreferrer" : undefined}
                        style={{ fontSize: 13.5, color: "rgba(255,255,255,.7)" }}
                      >
                        {x.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.08)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div
            className="mono"
            style={{ fontSize: 11, color: "rgba(255,255,255,.4)", letterSpacing: ".08em" }}
          >
            © 2020–2026 BUIDLY SRL · ALL RIGHTS RESERVED
          </div>
          <div style={{ display: "flex", gap: 24, fontSize: 12, color: "rgba(255,255,255,.5)" }}>
            <a href="mailto:hello@buidly.com">hello@buidly.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
