import type {
  BusinessTypeId,
  RequirementItem,
  RequirementStatus,
  StateCode,
} from "../types";
import {
  UP_CLINIC_REQUIREMENTS,
  UP_DIAGNOSTIC_REQUIREMENTS,
  UP_LABORATORY_REQUIREMENTS,
  UP_PHARMACY_REQUIREMENTS,
} from "./up";
import {
  MH_CLINIC_REQUIREMENTS,
  MH_DIAGNOSTIC_REQUIREMENTS,
  MH_LABORATORY_REQUIREMENTS,
  MH_PHARMACY_REQUIREMENTS,
} from "./maharashtra";

export { LAST_VERIFIED } from "./verification";

/**
 * The requirements matrix: every state × business-type combination resolves to
 * one list of classified items. Add a new state by adding one file in this
 * folder and one row here — no page component needs to change.
 */
export const REQUIREMENTS_MATRIX: Record<StateCode, Record<BusinessTypeId, RequirementItem[]>> = {
  UP: {
    pharmacy: UP_PHARMACY_REQUIREMENTS,
    clinic: UP_CLINIC_REQUIREMENTS,
    laboratory: UP_LABORATORY_REQUIREMENTS,
    diagnostic: UP_DIAGNOSTIC_REQUIREMENTS,
  },
  MH: {
    pharmacy: MH_PHARMACY_REQUIREMENTS,
    clinic: MH_CLINIC_REQUIREMENTS,
    laboratory: MH_LABORATORY_REQUIREMENTS,
    diagnostic: MH_DIAGNOSTIC_REQUIREMENTS,
  },
};

export const REQUIREMENT_STATUS_ORDER: RequirementStatus[] = [
  "legally-required",
  "conditionally-required",
  "pending-verification",
  "recommended",
  "optional",
];

export const REQUIREMENT_STATUS_META: Record<
  RequirementStatus,
  { label: string; description: string; badgeClass: string }
> = {
  "legally-required": {
    label: "Legally required",
    description: "Treated as a binding obligation for this configuration.",
    badgeClass: "border-primary/30 bg-primary/10 text-primary",
  },
  "conditionally-required": {
    label: "Conditionally required",
    description: "Applies only when the stated condition is met.",
    badgeClass: "border-amber-300 bg-amber-50 text-amber-900",
  },
  "pending-verification": {
    label: "Pending legal verification",
    description:
      "Proposed, recent or unverified. Not presented as operative law until checked against the primary source.",
    badgeClass: "border-dashed border-amber-400 bg-white text-amber-900",
  },
  recommended: {
    label: "Recommended",
    description: "Useful commercial practice. Not a legal requirement.",
    badgeClass: "border-accent/40 bg-accent/10 text-emerald-900",
  },
  optional: {
    label: "Optional",
    description: "Nice-to-have extra. Not a legal requirement.",
    badgeClass: "border-border bg-secondary text-secondary-foreground",
  },
};

export function getRequirements(state: StateCode, businessType: BusinessTypeId): RequirementItem[] {
  return REQUIREMENTS_MATRIX[state][businessType];
}

/** Requirements whose information is published on the website. */
export function getWebsiteDisclosureIds(
  state: StateCode,
  businessType: BusinessTypeId,
): string[] {
  return getRequirements(state, businessType)
    .filter((item) => item.audience === "website")
    .map((item) => item.id);
}

export interface RequirementSummary {
  total: number;
  website: number;
  legalVerified: number;
  legalPending: number;
  conditional: number;
  pendingVerification: number;
  recommended: number;
  optional: number;
}

export function summariseRequirements(items: RequirementItem[]): RequirementSummary {
  const count = (status: RequirementStatus) => items.filter((item) => item.status === status).length;
  const verified = (item: RequirementItem) => item.verification === "verified";

  return {
    total: items.length,
    website: items.filter((item) => item.audience === "website").length,
    legalVerified: items.filter((item) => item.status === "legally-required" && verified(item)).length,
    legalPending: items.filter((item) => item.status === "legally-required" && !verified(item)).length,
    conditional: count("conditionally-required"),
    pendingVerification: count("pending-verification"),
    recommended: count("recommended"),
    optional: count("optional"),
  };
}

export function isLegalStatus(status: RequirementStatus): boolean {
  return status === "legally-required" || status === "conditionally-required" || status === "pending-verification";
}
