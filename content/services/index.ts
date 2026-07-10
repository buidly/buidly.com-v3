import type { ServiceLandingContent } from "./types";
import { CASE_STUDIES } from "@/content/work";
import { mvp } from "./mvp";
import { apps } from "./apps";
import { saas } from "./saas";
import { ai } from "./ai";
import { web3 } from "./web3";

export const SERVICE_LANDINGS: ServiceLandingContent[] = [mvp, apps, saas, ai, web3];

export function getServiceLanding(slug: string): ServiceLandingContent | undefined {
  return SERVICE_LANDINGS.find((s) => s.slug === slug);
}

// Fail at module load (build time) if a proof link points at a missing case study.
for (const s of SERVICE_LANDINGS) {
  if (s.caseStudySlug && !CASE_STUDIES.some((c) => c.slug === s.caseStudySlug)) {
    throw new Error(`Service "${s.slug}" references unknown case study "${s.caseStudySlug}"`);
  }
}
