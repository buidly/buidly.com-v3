export type ServiceFAQ = { q: string; a: string };
export type ServiceDeliverable = { title: string; detail: string };

export type ServiceLandingContent = {
  slug: "mvp" | "apps" | "saas" | "ai" | "web3";
  name: string;
  /** Hero h1 — problem-first, verbatim from the homepage service card. */
  problem: string;
  /** Hero subline — the solution sentence. */
  solution: string;
  budget: string;
  /** Honest timeline/assurance chip (only site-backed facts). */
  timeline: string;
  deliverables: ServiceDeliverable[];
  /** Only set when a real /work page exists. */
  caseStudySlug?: "surflux" | "onefinity" | "claynosaurz";
  /** Stat-only proof (used by ai). */
  proofStat?: { value: string; label: string };
  /** Verbatim from existing testimonials. */
  quote?: { text: string; by: string };
  faq: ServiceFAQ[];
  metaTitle: string;
  metaDescription: string;
};
