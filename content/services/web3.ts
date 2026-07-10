import type { ServiceLandingContent } from "./types";

export const web3: ServiceLandingContent = {
  slug: "web3",
  name: "Web3 & Blockchain",
  problem: "You need trustless code — smart contracts, dApps, or protocol infra.",
  solution:
    "Protocol-grade Web3 engineering across Move, Rust, and Solidity — from smart contracts to cross-chain infrastructure holding nine figures.",
  budget: "€20–200K",
  timeline: "$100M+ secured across 4 chains, zero incidents",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Architecture first", detail: "Technical blueprint and stack decisions (Move, Rust, Solidity) approved before build starts." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real system, not a status email." },
    { title: "Audited, monitored, live", detail: "Audited smart contracts, monitoring infrastructure, and zero-downtime deployment — the OneFinity bridge standard." },
  ],
  caseStudySlug: "onefinity",
  quote: { text: "The kind of infrastructure work most teams can't even scope, let alone ship.", by: "Lucian Mincu · Co-Founder, MultiversX" },
  faq: [
    { q: "Have you handled real value before?", a: "The OneFinity bridge we built holds $100M+ in TVL across 4 chains with zero security incidents. Our company-wide record is zero incidents across 25+ products." },
    { q: "Which chains and languages?", a: "Move, Rust, and Solidity — production work across Sui, MultiversX, Solana, and Ethereum." },
    { q: "What does it cost?", a: "Web3 scopes vary widely: €20–200K, fixed-quoted after the discovery call." },
    { q: "Are the contracts audited?", a: "The OneFinity bridge shipped with audited smart contracts and monitoring infrastructure; audit scope for your project is fixed during the design stage." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration — launch and support is a standing stage of our process." },
  ],
  metaTitle: "Web3 & Blockchain development — protocol-grade | Buidly",
  metaDescription: "Smart contracts, dApps, protocol infra in Move/Rust/Solidity. $100M+ secured, zero incidents. €20–200K typical.",
};
