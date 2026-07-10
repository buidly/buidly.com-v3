import Image from "next/image";
import CaseMockup from "./CaseMockup";
import type { CaseImage } from "@/content/work/types";

export default function CaseImageSlot({ image, accent }: { image: CaseImage; accent: string }) {
  return (
    <div
      className="case-image-slot"
      style={{
        position: "relative",
        // Aspect lock only for real screenshots; stylized mocks render at natural height so nothing clips.
        aspectRatio: image.src ? image.aspect : undefined,
        minHeight: image.src ? undefined : 280,
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
        border: "1px solid var(--border)",
        background: `linear-gradient(135deg, ${accent}12 0%, ${accent}04 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: image.src ? 0 : 32,
      }}
    >
      {image.src ? (
        <div className="parallax parallax-img" style={{ position: "absolute", inset: 0 }}>
          <Image src={image.src} alt={image.alt} fill style={{ objectFit: "cover" }} sizes="(max-width: 960px) 100vw, 1280px" />
        </div>
      ) : (
        <div aria-hidden="true" style={{ display: "contents" }}>
          <div
            className="pattern-optional"
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.4,
              backgroundImage: `linear-gradient(${accent}10 1px, transparent 1px), linear-gradient(90deg, ${accent}10 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />
          <div className="parallax" style={{ position: "relative", width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <CaseMockup type={image.mockFallback} accent={accent} />
          </div>
        </div>
      )}
    </div>
  );
}
