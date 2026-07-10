import type { CaseStudy } from "./types";

export const surflux: CaseStudy = {
  slug: "surflux",
  client: "Mysten Labs",
  chain: "Sui",
  accent: "#4da2ff",
  title: "Surflux",
  tagline: "The data layer for Sui Network.",
  summary:
    "Real-time data infrastructure powering Sui's developer ecosystem — built from zero in 11 weeks, now in production across 12+ major dApps.",
  sector: ["Web3", "Infrastructure", "Developer tooling"],
  stack: ["Rust", "gRPC", "PostgreSQL", "Sui"],
  timeline: "11 weeks to production",
  metrics: [
    { value: "11", label: "weeks to prod" },
    { value: "340M+", label: "events indexed" },
    { value: "42ms", label: "p95 latency" },
  ],
  heroImage: { alt: "Surflux real-time event stream dashboard", aspect: "16/9", mockFallback: "dashboard" },
  sections: [
    {
      heading: "The problem",
      body: "Every team building on Sui was solving the same problem in isolation: getting reliable, real-time chain data into their product. Raw RPC access is too low-level for application work, so each dApp team was writing and operating its own indexer — duplicated effort, inconsistent data quality, and infrastructure none of them wanted to own. The ecosystem needed a shared data layer: one source of indexed, queryable, streaming chain data that any developer could build on.",
    },
    {
      heading: "The constraints",
      body: "Protocol-grade reliability from day one — downstream dApps would depend on this in production. Latency low enough for real-time trading interfaces. And a hard timeline: the ecosystem was growing now, so the first production release had to ship in weeks, not quarters.",
    },
    {
      heading: "Architecture & approach",
      body: "We built Surflux as a set of Rust services around a streaming core: flux streams for real-time event delivery, an NFT Indexing API, DeepBook indexing for order-book data, and gRPC interfaces for high-throughput consumers. Each indexing pipeline is independently deployable and monitored, so a failure in one domain never degrades the others. From zero to the first production deployment took 11 weeks.",
      image: { alt: "Surflux architecture — indexing pipelines and streaming core", aspect: "4/3", mockFallback: "dashboard" },
    },
    {
      heading: "The outcome",
      body: "Surflux runs in production across 12+ major Sui dApps, has indexed over 340 million events, and serves queries at 42ms p95 latency. It's core ecosystem infrastructure — the kind developers stop thinking about because it just works.",
    },
  ],
  quote: {
    text: "Buidly pushing infra forward on Sui where it matters.",
    by: "George Danezis",
    role: "Chief Scientist, Mysten Labs",
  },
  next: "onefinity",
};
