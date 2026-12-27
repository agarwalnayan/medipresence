import type { StateCode, StateDefinition } from "./types";

/** States supported by the MediPresence demonstration platform. */
export const STATES: StateDefinition[] = [
  {
    code: "UP",
    slug: "up",
    name: "Uttar Pradesh",
    shortName: "UP",
    description:
      "For pharmacies, clinics, pathology labs and diagnostic centres in Uttar Pradesh.",
    highlight:
      "Pharmacy websites include the UPFSDA public-disclosure checklist dated 1 October 2026, with each item marked by verification status.",
    sampleCity: "Lucknow",
  },
  {
    code: "MH",
    slug: "mh",
    name: "Maharashtra",
    shortName: "Maharashtra",
    description:
      "For pharmacies, clinics, pathology labs and diagnostic centres in Maharashtra.",
    highlight:
      "Clinic, lab and diagnostic websites include the proposed clinical-establishment information checklist from the 2026 Bill — clearly marked as awaiting verification of commencement.",
    sampleCity: "Pune",
  },
];

export const STATE_BY_CODE: Record<StateCode, StateDefinition> = Object.fromEntries(
  STATES.map((state) => [state.code, state]),
) as Record<StateCode, StateDefinition>;

export function getStateBySlug(slug: string | undefined): StateDefinition | undefined {
  if (!slug) return undefined;
  const normalised = slug.toLowerCase();
  return STATES.find((state) => state.slug === normalised || state.code.toLowerCase() === normalised);
}

export function getStateByCode(code: StateCode): StateDefinition {
  return STATE_BY_CODE[code];
}
