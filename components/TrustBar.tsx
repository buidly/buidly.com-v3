"use client";

export default function TrustBar() {
  // Missing logo SVGs — drop the file into public/assets/partners/ and add an entry here:
  //   { name: "Mysten Labs",  src: "/assets/partners/mysten-labs.svg" }
  //   { name: "Claynosaurz",  src: "/assets/partners/claynosaurz.svg" }
  //   { name: "Gameloft",     src: "/assets/partners/gameloft.svg" }
  //   { name: "Boogas",       src: "/assets/partners/boogas.svg" }
  //   { name: "Midas",        src: "/assets/partners/midas.svg" }  — file exists but is corrupted (empty <image> ref); needs re-export from design source
  const logos = [
    { name: "MultiversX", src: "/assets/partners/mmvx.svg" },
    { name: "xPortal", src: "/assets/partners/xportal.svg" },
    { name: "OneFinity", src: "/assets/partners/onefinity.svg" },
    { name: "Materia Prima", src: "/assets/partners/materia-prima.svg" },
    { name: "Umbrella", src: "/assets/partners/umbrella.svg" },
    { name: "OneDex", src: "/assets/partners/onedex.svg" },
    { name: "xExchange", src: "/assets/partners/xexchange.svg" },
  ];

  return (
    <section
      style={{
        padding: "32px 0",
        background: "#fff",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="wrap-wide">
        <div
          className="trust-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 40,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 14px",
                background: "var(--bg-blue)",
                border: "1px solid var(--blue-200)",
                borderRadius: 999,
              }}
            >
              <span
                className="mono"
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "var(--coral)",
                  lineHeight: 1,
                  fontFeatureSettings: '"tnum"',
                }}
              >
                0
              </span>
              <div style={{ fontSize: 13, color: "var(--ink)", fontWeight: 500 }}>
                security incidents ·{" "}
                <span style={{ color: "var(--fg3)" }}>5 years, 25+ products</span>
              </div>
            </div>
          </div>

          <div
            style={{
              overflow: "hidden",
              position: "relative",
              maxWidth: 800,
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            <div className="marquee-track">
              {[...logos, ...logos].map((l, idx) => (
                <div
                  key={idx}
                  // second copy of the list exists only for the CSS marquee loop
                  aria-hidden={idx >= logos.length || undefined}
                  style={{
                    padding: "0 28px",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    opacity: 0.55,
                    transition: "opacity .2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = ".55")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.src}
                    alt={l.name}
                    style={{ height: 26, width: "auto", filter: "grayscale(1) brightness(0.4)" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
