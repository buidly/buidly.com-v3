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
