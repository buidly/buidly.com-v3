import type { CaseStudy } from "./types";
import { surflux } from "./surflux";
import { onefinity } from "./onefinity";
import { claynosaurz } from "./claynosaurz";

export const CASE_STUDIES: CaseStudy[] = [surflux, onefinity, claynosaurz];

// Fail at module load (build time for static pages) if a `next` slug dangles.
for (const c of CASE_STUDIES) {
  if (!CASE_STUDIES.some((o) => o.slug === c.next)) {
    throw new Error(`CaseStudy "${c.slug}" points to unknown next slug "${c.next}"`);
  }
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
