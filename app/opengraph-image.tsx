import { ImageResponse } from "next/og";

export const alt =
  "Buidly — senior engineering studio. Built to last. Shipped in weeks.";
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
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            buidly
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.02,
            }}
          >
            Built to last.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.02,
              color: "#4db8ff",
            }}
          >
            Shipped in weeks.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 48,
            fontSize: 24,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          <div style={{ display: "flex" }}>25+ products shipped</div>
          <div style={{ display: "flex" }}>$100M+ secured</div>
          <div style={{ display: "flex" }}>0 security incidents</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
