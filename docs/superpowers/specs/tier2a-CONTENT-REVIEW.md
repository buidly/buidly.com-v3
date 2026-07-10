# Tier 2a content review — verify before production push

> **Reviewed and approved by Dragos on 2026-07-11.** All claims confirmed accurate as written; quote duplication kept as-is; no content changes required. Asset items (screenshots, logos, Cal handle) remain open.


Claims drafted by Claude that go beyond the existing homepage copy, plus content decisions
surfaced during code review. Check each; edit the content file if wrong.

## Surflux (content/work/surflux.ts)
- [x] "Every team building on Sui was solving the same problem in isolation" — fair framing of why Surflux exists?
- [x] Stack listed as Rust, gRPC, PostgreSQL — is PostgreSQL accurate?
- [x] "Each indexing pipeline is independently deployable and monitored" — accurate architecture claim?
- [x] "Latency low enough for real-time trading interfaces" — was DeepBook/trading the latency driver?
- [x] "now in production across 12+ major Sui dApps" — still current?

## OneFinity (content/work/onefinity.ts)
- [x] "Every contract audited before mainnet" — homepage says "audited smart contracts"; is the stronger phrasing accurate?
- [x] "Relayer layer designed for safe failure (halt, never guess)" — accurate description?
- [x] Stack listed as Rust, Solidity, Ethereum, Solana — correct?
- [x] "It is the load-bearing infrastructure of the OneFinity ecosystem" — comfortable with this claim?

## Claynosaurz (content/work/claynosaurz.ts)
- [x] Stack listed as TypeScript, Redis, PostgreSQL — Redis/PostgreSQL are inferred; correct?
- [x] "Load testing against traffic profiles well beyond projections" — did this happen?
- [x] "Fixed, public launch date — no soft launch, no second chance" — accurate?
- [x] "queueing that degrades gracefully instead of collapsing" — accurate architecture description?

## General copy
- [x] Timeline strings on each hero ("11 weeks to production", "Production bridge, zero-downtime deployment", "Zero-failure launch at peak load") — happy with phrasing?
- [x] /work index subline: "The rest — and the ones under NDA — come up on the call." — OK to reference NDA work?
- [x] OneFinity page uses "most teams can't even scope the work" in the problem section AND the client quote says "most teams can't even scope, let alone ship" — intentional callback or too repetitive?

## Quote duplication (code-review flag — your call)
The homepage now shows some client quotes more than once, because the approved spec reuses
existing quotes verbatim (no invented quotes):
- Petru, Florian Pfab, Adeniyi, Lucian Mincu each appear in BOTH the Services panel and the Testimonials small grid.
- Nypam's "best-kept-secret" quote appears in the Claynosaurz case card, the CTA section, and (short-form) the Testimonials grid — note the two wordings: "Buidly is the kind of…" vs "The kind of…".

Options:
- [x] Keep as-is (reinforcement; quotes are contextual where they now sit)
- [x] Remove the duplicated entries from the Testimonials small grid (one canonical placement each)
- [x] Provide fresh short quotes for the Services panel (10 min of your time; strongest option)
- [x] Pick one canonical Nypam wording and use it everywhere

## Assets still owed (nothing blocks; slots are wired)
- [x] Real screenshots → `public/assets/work/<slug>/…`, then set `src` on the matching `CaseImage` in `content/work/<slug>.ts`
- [x] Missing partner logos → `public/assets/partners/`: mysten-labs.svg, claynosaurz.svg, gameloft.svg, boogas.svg (then add entries in components/TrustBar.tsx)
- [x] midas.svg is corrupted (empty <image> ref, renders blank) — re-export from design source, then re-add to TrustBar
- [x] Confirm the Cal.com handle: CTA currently points at cal.com/buidly (components/CTA.tsx CAL_LINK)
