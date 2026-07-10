import type { CaseStudy } from "./types";

export const onefinity: CaseStudy = {
  slug: "onefinity",
  client: "OneFinity",
  chain: "MultiversX",
  accent: "#e8465a",
  title: "Cross-chain bridge",
  tagline: "A sovereign blockchain and bridge handling $100M+ in TVL.",
  summary:
    "Custom appchain plus a production bridge to Ethereum, Solana, and MultiversX — audited contracts and monitoring infrastructure securing $100M+ in user assets with zero incidents.",
  sector: ["Web3", "Infrastructure", "DeFi"],
  stack: ["Rust", "Solidity", "MultiversX", "Ethereum", "Solana"],
  timeline: "Production bridge, zero-downtime deployment",
  metrics: [
    { value: "$100M+", label: "total value" },
    { value: "0", label: "incidents" },
    { value: "4", label: "chains bridged" },
  ],
  heroImage: { alt: "OneFinity bridge interface", aspect: "16/9", mockFallback: "bridge" },
  sections: [
    {
      heading: "The problem",
      body: "OneFinity needed its own sovereign chain — and a way for users to move real value onto it from the ecosystems where that value already lived: Ethereum, Solana, and MultiversX. A bridge is the highest-stakes component in Web3: it custodies user assets in flight, and a single flaw is unrecoverable. This is the category of infrastructure where most teams can't even scope the work.",
    },
    {
      heading: "The constraints",
      body: "User assets at nine-figure scale meant security wasn't a feature — it was the product. Every contract audited before mainnet. Deployments with zero downtime, because a bridge that pauses is a bridge users stop trusting. And full observability: monitoring that surfaces anomalies before they become incidents.",
    },
    {
      heading: "Architecture & approach",
      body: "We built a custom appchain and a production bridge connecting it to Ethereum, Solana, and MultiversX. Audited smart contracts on every chain, a relayer layer designed for safe failure (halt, never guess), and monitoring infrastructure watching every transfer end to end. Deployment pipelines were built for zero-downtime releases from day one.",
      image: { alt: "Bridge architecture across four chains", aspect: "4/3", mockFallback: "bridge" },
    },
    {
      heading: "The outcome",
      body: "The bridge operates in production handling over $100M in total value locked across 4 chains — with zero security incidents. It is the load-bearing infrastructure of the OneFinity ecosystem.",
    },
  ],
  quote: {
    text: "The kind of infrastructure work most teams can't even scope, let alone ship.",
    by: "Lucian Mincu",
    role: "Co-Founder, MultiversX",
  },
  next: "claynosaurz",
};
