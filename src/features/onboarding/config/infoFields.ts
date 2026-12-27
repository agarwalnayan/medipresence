import type { BusinessTypeId, WebsiteConfiguration } from "../../../config/types";

/**
 * Maps every entry in the shared `INFO_FIELDS` matrix to the onboarding field
 * or list that satisfies it. The requirements matrix stays the source of truth:
 * onboarding never invents its own list of required information.
 */
const DIRECT_FIELD_KEYS: Record<string, string> = {
  businessName: "businessInformation.businessName",
  address: "businessInformation.address",
  phone: "businessInformation.phone",
  email: "businessInformation.email",
  openingHours: "businessInformation.openingHours",
  licenceNumber: "businessContent.licence.licenceNumber",
  licenceHolderName: "businessContent.licence.licenceHolderName",
  licensedPremisesAddress: "businessContent.licence.licensedPremises",
  pharmacistName: "businessContent.pharmacist.name",
  pharmacistRegistrationNumber: "businessContent.pharmacist.registrationNumber",
  pharmacistPhoto: "businessContent.pharmacist.photoDataUrl",
  updateSchedule: "businessContent.operations.updateSchedule",
  websiteUrlForPremises: "businessContent.operations.websiteUrl",
  registrationNumber: "businessContent.registration.number",
  registrationAuthority: "businessContent.registration.authority",
  patientRightsBilling: "businessContent.patientRights.rights",
};

/** Info fields that are satisfied by a repeatable list (possibly type-dependent). */
export function infoFieldListKey(infoId: string, businessType: BusinessTypeId): string | undefined {
  switch (infoId) {
    case "weeklyStockData":
      return "businessContent.products";
    case "doctorProfiles":
    case "practitionerDetails":
      return "businessContent.practitioners";
    case "services":
      return businessType === "diagnostic" ? "businessContent.imagingServices" : "businessContent.services";
    case "rateList":
      if (businessType === "clinic") return "businessContent.rates";
      if (businessType === "laboratory") return "businessContent.tests"; // plus packages
      if (businessType === "diagnostic") return "businessContent.imagingServices";
      return undefined;
    case "testCatalogue":
    case "preparationInstructions":
      return businessType === "diagnostic" ? "businessContent.imagingServices" : "businessContent.tests";
    case "packages":
      return "businessContent.packages";
    default:
      return undefined;
  }
}

/** Onboarding field key(s) that a matrix info field maps to. */
export function onboardingKeysForInfoField(infoId: string, businessType: BusinessTypeId): string[] {
  const direct = DIRECT_FIELD_KEYS[infoId];
  if (direct) return [direct];
  const list = infoFieldListKey(infoId, businessType);
  if (!list) return [];
  if (infoId === "rateList" && businessType === "laboratory") {
    return ["businessContent.tests", "businessContent.packages"];
  }
  return [list];
}

/** All onboarding field keys marked "Required" for this configuration. */
export function requiredOnboardingKeys(config: WebsiteConfiguration): Set<string> {
  const keys = new Set<string>();
  for (const infoId of config.requiredInfoFields) {
    for (const key of onboardingKeysForInfoField(infoId, config.businessType)) {
      keys.add(key);
    }
  }
  return keys;
}

export function isFieldRequired(keys: Set<string>, fieldKey: string): boolean {
  return keys.has(fieldKey);
}

/** True when any one of the supplied matrix info fields is required for the configuration. */
export function anyInfoRequired(config: WebsiteConfiguration, infoIds: string[]): boolean {
  return infoIds.some((id) => config.requiredInfoFields.includes(id));
}
