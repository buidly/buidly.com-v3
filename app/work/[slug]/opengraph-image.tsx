import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudy } from "@/content/work";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Buidly case study";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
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
