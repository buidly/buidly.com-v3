import type { ServiceLandingContent } from "./types";

export const mvp: ServiceLandingContent = {
  slug: "mvp",
  name: "Sprint MVP",
  problem: "You need to ship an MVP — fast, without cutting corners later.",
  solution:
    "A production-ready first version, built by senior engineers in weeks — architecture, security, and scale built in from day one.",
  budget: "€5–12K",
  timeline: "Burnify shipped to production in 6 weeks",
  deliverables: [
    { title: "Fixed scope in 48h", detail: "Free discovery call; you leave with a fixed scope, timeline, and quote within 48 hours." },
    { title: "Design before code", detail: "UX flows, Figma prototype, and a system diagram you approve before we write a line of code." },
    { title: "Weekly demos", detail: "A deployable build every Friday — you see the real product, not a status email." },
    { title: "Launch, not a prototype", detail: "Production deploy with monitoring and a runbook. Your product ships." },
  ],
  quote: { text: "The perfect Web3 partner, delivering beyond our expectations.", by: "Petru · Burnify" },
  faq: [
    { q: "How fast can we start?", a: "First call is free and usually happens within days. You get a fixed scope, timeline, and quote within 48 hours of it — then we start." },
    { q: "What does it cost?", a: "Typical Sprint MVP budgets run €5–12K. The quote is fixed before we write code, so the number you approve is the number you pay." },
    { q: "Will I have to rebuild it later?", a: "No — that's the point of senior engineers. Architecture, security, and scale are built in from day one, so the MVP is the foundation, not a throwaway." },
    { q: "How do I follow progress?", a: "Weekly demos, every Friday, of a deployable build. You watch the real product take shape instead of reading status emails." },
    { q: "What happens after launch?", a: "Production deploy, monitoring, and iteration on real user feedback — launch and support is a standing stage of our process, not an afterthought." },
  ],
  metaTitle: "Sprint MVP — production-ready in weeks | Buidly",
  metaDescription: "Ship your MVP fast without cutting corners: fixed scope in 48h, senior engineers, weekly demos, €5–12K typical budget.",
};
