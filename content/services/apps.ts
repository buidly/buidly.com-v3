import type { ServiceLandingContent } from "./types";

export const apps: ServiceLandingContent = {
  slug: "apps",
  name: "Custom Web & Mobile Apps",
  problem: "Your workflow is stuck in spreadsheets. You need a tool built for it.",
  solution:
    "Custom web and mobile applications shaped around how your team actually works — designed, built, and shipped by senior engineers.",
  budget: "€12–35K",
  timeline: "Fixed scope and quote within 48 hours",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Design before code", detail: "UX flows, Figma prototype, and a system diagram you approve before we write a line of code." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real product, not a status email." },
    { title: "Launch, not a prototype", detail: "Production deploy with monitoring and a runbook. Your product ships." },
  ],
  quote: { text: "Working with Buidly has been a game-changer for Materia Prima.", by: "Florian Pfab · Materia Prima" },
  faq: [
    { q: "We're not a software company — is that a problem?", a: "It's the normal case. Materia Prima is a board game company; we built their companion app. You bring the workflow knowledge, we bring the engineering." },
    { q: "What does it cost?", a: "Typical custom app budgets run €12–35K, with a fixed quote agreed before any code is written." },
    { q: "Web, mobile, or both?", a: "Whatever the workflow needs — we ship web, iOS, and Android, and the architecture is decided together in the design stage before you commit." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, of a deployable build." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration on real user feedback — launch and support is a standing stage of our process." },
  ],
  metaTitle: "Custom Web & Mobile Apps — built for your workflow | Buidly",
  metaDescription: "Replace the spreadsheet with a tool built for your team: Figma-first design, weekly demos, €12–35K typical budget.",
};
