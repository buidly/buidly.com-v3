import type { CaseStudy } from "./types";

export const claynosaurz: CaseStudy = {
  slug: "claynosaurz",
  client: "Claynosaurz",
  chain: "Solana",
  accent: "#14f195",
  title: "Popkins NFT drop",
  tagline: "NFT infrastructure at scale for one of Solana's biggest brands.",
  summary:
    "High-traffic minting infrastructure for the Popkins drop — 180k concurrent users, 99.98% uptime, every mint settled and every NFT delivered.",
  sector: ["Web3", "Consumer", "NFT"],
  stack: ["Solana", "TypeScript", "Redis", "PostgreSQL"],
  timeline: "Zero-failure launch at peak load",
  metrics: [
    { value: "180k", label: "concurrent users" },
    { value: "99.98%", label: "uptime" },
    { value: "12s", label: "mint settlement" },
  ],
  heroImage: { alt: "Popkins mint experience on mobile", aspect: "16/9", mockFallback: "mobile" },
  sections: [
    {
      heading: "The problem",
      body: "Claynosaurz is one of the biggest consumer brands on Solana, and the Popkins drop was set to pull an enormous audience into a single moment. NFT mints fail in public: when infrastructure buckles under peak load, users see it live, on-chain, and on social media within minutes. The mandate was simple to state and hard to deliver — every mint settles, every NFT is delivered, no matter the traffic.",
    },
    {
      heading: "The constraints",
      body: "Peak load measured in hundreds of thousands of concurrent users, arriving in the same minute. Real-time inventory that can never oversell. And a fixed, public launch date — no soft launch, no second chance.",
    },
    {
      heading: "Architecture & approach",
      body: "We built the minting infrastructure, backend, and real-time inventory system for the drop. The design assumed worst-case traffic from the start: queueing that degrades gracefully instead of collapsing, inventory state engineered for correctness under concurrent writes, and load testing against traffic profiles well beyond projections.",
      image: { alt: "Mint queue and real-time inventory dashboard", aspect: "4/3", mockFallback: "mobile" },
    },
    {
      heading: "The outcome",
      body: "The drop handled 180,000 concurrent users at peak with 99.98% uptime and 12-second mint settlement. Zero failures: every mint settled, every NFT delivered.",
    },
  ],
  quote: {
    text: "Buidly is the kind of best-kept-secret team I want all to myself.",
    by: "Nypam",
    role: "Head of Product, Claynosaurz",
  },
  next: "surflux",
};
