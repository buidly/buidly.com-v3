import type { ServiceLandingContent } from "./types";

export const ai: ServiceLandingContent = {
  slug: "ai",
  name: "AI Integration",
  problem: "You want AI to handle the repetitive work — chat, docs, workflows.",
  solution:
    "LLM, RAG, and automation systems wired into your product and your workflows — built to production standards, not demo-ware.",
  budget: "€8–45K",
  timeline: "Fixed scope and quote within 48 hours",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Design before code", detail: "Workflow mapping and a technical blueprint you approve before we write a line of code." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real system on your real data." },
    { title: "Launch, not a prototype", detail: "Production deploy with monitoring and a runbook — an agent that keeps working after the demo." },
  ],
  proofStat: { value: "2k+", label: "support tickets/mo handled by an agent we built for a SaaS client" },
  faq: [
    { q: "What can the AI actually take over?", a: "Repetitive, well-scoped work first: support chat, document processing, internal workflows. Our support agent for a SaaS client handles 2k+ tickets a month." },
    { q: "What does it cost?", a: "Typical AI integration budgets run €8–45K depending on scope, fixed-quoted before code." },
    { q: "Which stack do you use?", a: "LLM, RAG, and automation tooling chosen per problem during the design stage — you approve the technical blueprint before build starts." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, on real data." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration — launch and support is a standing stage of our process." },
  ],
  metaTitle: "AI Integration — LLM, RAG & automation in production | Buidly",
  metaDescription: "AI that handles the repetitive work: support, docs, workflows. Production-grade, 2k+ tickets/mo proven. €8–45K typical.",
};
