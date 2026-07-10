import type { ServiceLandingContent } from "./types";

export const saas: ServiceLandingContent = {
  slug: "saas",
  name: "SaaS & Platform",
  problem: "You're building a commercial product and users will pay monthly.",
  solution:
    "Multi-tenant SaaS platforms engineered for paying customers — billing, reliability, and scale handled by senior engineers.",
  budget: "€35–120K",
  timeline: "Surflux went from zero to production in 11 weeks",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Architecture first", detail: "Stack decisions, system diagram, and a Figma prototype approved before build starts." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real product, not a status email." },
    { title: "Production-grade launch", detail: "Deploy, monitoring, runbook, and iteration on real usage — infrastructure your customers can pay for." },
  ],
  caseStudySlug: "surflux",
  quote: { text: "If you're building on Sui, Buidly is your new best friend.", by: "Adeniyi · Mysten Labs" },
  faq: [
    { q: "Can you handle production scale?", a: "Surflux indexes 340M+ events at 42ms p95 latency across 12+ production dApps. Scale is an architecture decision we make on day one, not a retrofit." },
    { q: "What does it cost?", a: "Typical SaaS builds run €35–120K depending on scope, fixed-quoted before code." },
    { q: "How long until customers can use it?", a: "Surflux went from zero to production in 11 weeks. Your timeline is fixed with your scope within 48 hours of the first call." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, of a deployable build." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration on real user feedback — launch and support is a standing stage of our process." },
  ],
  metaTitle: "SaaS & Platform development — built for paying users | Buidly",
  metaDescription: "Commercial-grade SaaS from senior engineers: architecture first, weekly demos, proven at 340M+ events indexed. €35–120K typical.",
};
