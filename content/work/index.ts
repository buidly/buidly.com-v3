import type { CaseStudy } from "./types";
import { surflux } from "./surflux";
import { onefinity } from "./onefinity";
import { claynosaurz } from "./claynosaurz";

export const CASE_STUDIES: CaseStudy[] = [surflux, onefinity, claynosaurz];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
