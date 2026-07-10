import type { MockType } from "@/content/work/types";

export default function CaseMockup({ type, accent }: { type: MockType; accent: string }) {
  if (type === "dashboard") return <DashboardMock accent={accent} />;
  if (type === "bridge") return <BridgeMock accent={accent} />;
  if (type === "mobile") return <MobileMock accent={accent} />;
  return null;
}

function DashboardMock({ accent }: { accent: string }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 540,
        background: "#0a1628",
        borderRadius: 14,
        boxShadow: "0 30px 60px -15px rgba(10,41,87,.3)",
        overflow: "hidden",
        position: "relative",
        transform: "perspective(2000px) rotateY(-3deg)",
      }}
    >
      <div
        style={{
          padding: "10px 14px",
          background: "#061220",
          borderBottom: "1px solid rgba(255,255,255,.08)",
          display: "flex",
          gap: 6,
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#ff5f57" }} />
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#febc2e" }} />
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#28c840" }} />
        <div
          className="mono"
          style={{ flex: 1, textAlign: "center", fontSize: 10, color: "rgba(255,255,255,.35)" }}
        >
          surflux.buidly.dev
        </div>
      </div>
      <div style={{ padding: 18 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <div>
            <div
              className="mono"
              style={{
                fontSize: 9,
                color: "rgba(255,255,255,.4)",
                letterSpacing: ".08em",
                marginBottom: 3,
              }}
            >
              FLUX STREAM / MAINNET
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>DeepBook events</div>
          </div>
          <div className="mono" style={{ fontSize: 10, color: accent }}>
            ●  live · 2,481 ev/s
          </div>
        </div>

        <div style={{ height: 120, display: "flex", alignItems: "end", gap: 2, marginBottom: 14 }}>
          {[32, 38, 30, 42, 50, 44, 52, 58, 48, 60, 68, 62, 72, 80, 74, 84, 92, 86, 96, 104, 98, 108, 116, 110, 120, 128].map(
            (h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${(h / 128) * 100}%`,
                  background: `linear-gradient(180deg, ${accent}, ${accent}33)`,
                  borderRadius: 1,
                }}
              />
            )
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {[
            { l: "Indexed 24h", v: "12.4M" },
            { l: "Subscribers", v: "847" },
            { l: "Uptime", v: "99.98%" },
          ].map((m, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,.04)",
                padding: 10,
                borderRadius: 6,
                border: "1px solid rgba(255,255,255,.05)",
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 8.5,
                  color: "rgba(255,255,255,.35)",
                  letterSpacing: ".1em",
                  marginBottom: 3,
                }}
              >
                {m.l.toUpperCase()}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>
                {m.v}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 12,
            padding: 10,
            background: "rgba(0,0,0,.3)",
            borderRadius: 6,
            fontFamily: "var(--font-mono), monospace",
            fontSize: 10,
            lineHeight: 1.6,
          }}
        >
          <div style={{ color: "rgba(255,255,255,.35)" }}>
            [14:32:04] <span style={{ color: accent }}>tx 0x4f..8ea</span> order_filled 2,840 SUI
          </div>
          <div style={{ color: "rgba(255,255,255,.35)" }}>
            [14:32:04] <span style={{ color: accent }}>tx 0x7b..2cd</span> pool_created USDC/SUI
          </div>
          <div style={{ color: "rgba(255,255,255,.35)" }}>
            [14:32:05] <span style={{ color: accent }}>tx 0x91..4fa</span> liquidity_added 14k
          </div>
        </div>
      </div>
    </div>
  );
}

function BridgeMock({ accent }: { accent: string }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 480,
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 30px 60px -15px rgba(10,41,87,.25)",
        border: "1px solid var(--border)",
        overflow: "hidden",
        transform: "perspective(2000px) rotateY(3deg)",
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
          OneFinity Bridge
        </div>
        <span className="mono" style={{ fontSize: 10, color: accent }}>
          ●  Mainnet
        </span>
      </div>

      <div style={{ padding: 22 }}>
        <div
          className="mono"
          style={{ fontSize: 10, color: "var(--fg3)", letterSpacing: ".1em", marginBottom: 10 }}
        >
          FROM
        </div>
        <div
          style={{
            background: "var(--bg-tint)",
            borderRadius: 10,
            padding: 14,
            marginBottom: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 13, color: "var(--fg3)", marginBottom: 4 }}>MultiversX</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
              2,480.00
            </div>
          </div>
          <div
            style={{
              background: "#fff",
              padding: "8px 12px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            EGLD
          </div>
        </div>

        <div style={{ textAlign: "center", margin: "10px 0" }}>
          <div
            style={{
              display: "inline-flex",
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: accent,
              color: "#fff",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 2v12M3 9l5 5 5-5" />
            </svg>
          </div>
        </div>

        <div
          className="mono"
          style={{ fontSize: 10, color: "var(--fg3)", letterSpacing: ".1em", marginBottom: 10 }}
        >
          TO
        </div>
        <div
          style={{
            background: "var(--bg-tint)",
            borderRadius: 10,
            padding: 14,
            marginBottom: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 13, color: "var(--fg3)", marginBottom: 4 }}>Ethereum</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
              28.4127
            </div>
          </div>
          <div
            style={{
              background: "#fff",
              padding: "8px 12px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            ETH
          </div>
        </div>

        <div
          style={{
            background: "var(--bg-tint)",
            borderRadius: 8,
            padding: 12,
            fontSize: 11,
            color: "var(--fg3)",
            marginBottom: 14,
            display: "grid",
            gridTemplateColumns: "1fr auto",
            rowGap: 4,
          }}
        >
          <span>Network fee</span>
          <span style={{ color: "var(--ink)", fontWeight: 500 }}>€1.84</span>
          <span>Bridge time</span>
          <span style={{ color: "var(--ink)", fontWeight: 500 }}>~ 4m 20s</span>
          <span>Route audit</span>
          <span style={{ color: "var(--green)", fontWeight: 500 }}>✓ Verified</span>
        </div>

        <button
          style={{
            width: "100%",
            height: 48,
            border: 0,
            borderRadius: 10,
            background: accent,
            color: "#fff",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Bridge assets
        </button>
      </div>
    </div>
  );
}

function MobileMock({ accent }: { accent: string }) {
  return (
    <div style={{ display: "flex", gap: 20, alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          width: "min(240px, 100%)",
          aspectRatio: "1 / 2",
          background: "#000",
          borderRadius: 38,
          padding: 6,
          boxShadow: "0 30px 60px -15px rgba(10,41,87,.35)",
          border: "1px solid rgba(0,0,0,.5)",
          transform: "perspective(2000px) rotateY(-6deg)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 32,
            overflow: "hidden",
            background: `linear-gradient(180deg, ${accent}22, #0a1628)`,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 10,
              left: "50%",
              transform: "translateX(-50%)",
              width: 80,
              height: 22,
              background: "#000",
              borderRadius: 14,
              zIndex: 2,
            }}
          />
          <div style={{ padding: "44px 20px 20px" }}>
            <div
              className="mono"
              style={{
                fontSize: 9,
                color: "rgba(255,255,255,.5)",
                letterSpacing: ".1em",
                marginBottom: 6,
              }}
            >
              POPKINS DROP
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                marginBottom: 14,
              }}
            >
              Claim your
              <br />
              Claynosaur.
            </div>
            <div
              style={{
                aspectRatio: "1",
                borderRadius: 16,
                background: `linear-gradient(135deg, ${accent}, #0a1628)`,
                marginBottom: 14,
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="80%" height="80%" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="40" r="18" fill="#fff" fillOpacity=".8" />
                <ellipse cx="50" cy="75" rx="32" ry="14" fill="#fff" fillOpacity=".6" />
                <circle cx="44" cy="38" r="3" fill="#000" />
                <circle cx="56" cy="38" r="3" fill="#000" />
              </svg>
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  background: "rgba(0,0,0,.4)",
                  backdropFilter: "blur(8px)",
                  padding: "4px 8px",
                  borderRadius: 6,
                  fontSize: 10,
                  color: "#fff",
                  fontFamily: "var(--font-mono), monospace",
                }}
              >
                #4821 / 10k
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 14,
                fontSize: 11,
                color: "rgba(255,255,255,.7)",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 9,
                    opacity: 0.6,
                    fontFamily: "var(--font-mono), monospace",
                    letterSpacing: ".08em",
                  }}
                >
                  PRICE
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>2.4 SOL</div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 9,
                    opacity: 0.6,
                    fontFamily: "var(--font-mono), monospace",
                    letterSpacing: ".08em",
                  }}
                >
                  QUEUE
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>#142 / 180k</div>
              </div>
            </div>
            <button
              style={{
                width: "100%",
                height: 44,
                border: 0,
                borderRadius: 12,
                background: accent,
                color: "#0a1628",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              Mint now
            </button>
          </div>
        </div>
      </div>

      <div className="mobile-widgets" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { l: "CONCURRENT", v: "180,432", c: accent },
          { l: "MINTED 24H", v: "9,847", c: "#4db8ff" },
          { l: "AVG SETTLE", v: "12s", c: "#17b26a" },
        ].map((w, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              padding: "14px 18px",
              borderRadius: 12,
              border: "1px solid var(--border)",
              boxShadow: "0 8px 20px -8px rgba(10,41,87,.1)",
              minWidth: 140,
            }}
          >
            <div
              className="mono"
              style={{
                fontSize: 9,
                color: "var(--fg3)",
                letterSpacing: ".12em",
                marginBottom: 5,
              }}
            >
              {w.l}
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: w.c,
                fontFeatureSettings: '"tnum"',
              }}
            >
              {w.v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
