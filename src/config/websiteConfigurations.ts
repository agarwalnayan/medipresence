import type {
  BusinessTypeId,
  ModuleId,
  StateCode,
  WebsiteConfiguration,
} from "./types";
import { BUSINESS_TYPE_BY_ID, BUSINESS_TYPES } from "./businessTypes";
import { INFO_FIELDS, MODULE_DEFINITIONS, moduleBelongsTo, OPTIONAL_MODULES } from "./modules";
import { STATES, STATE_BY_CODE } from "./states";
import { getRequirements, getWebsiteDisclosureIds } from "./requirements";

/**
 * The eight website configurations. This is the single source of truth for
 * what each state + business-type combination renders.
 */
function buildConfiguration(input: {
  state: StateCode;
  businessType: BusinessTypeId;
  modules: ModuleId[];
  requiredInfoFields: string[];
  recommendedOptionalModules: string[];
  updatePolicy: string;
  demoBusinessId: string;
}): WebsiteConfiguration {
  const state = STATE_BY_CODE[input.state];
  const businessType = BUSINESS_TYPE_BY_ID[input.businessType];
  const requirements = getRequirements(input.state, input.businessType);

  return {
    key: `${input.state}:${input.businessType}`,
    state: input.state,
    businessType: input.businessType,
    template: input.businessType,
    layout: input.businessType,
    path: `/demo/${state.slug}/${businessType.slug}`,
    modules: input.modules,
    requiredInfoFields: input.requiredInfoFields,
    recommendedOptionalModules: input.recommendedOptionalModules,
    disclosures: getWebsiteDisclosureIds(input.state, input.businessType),
    requirements,
    updatePolicy: input.updatePolicy,
    demoBusinessId: input.demoBusinessId,
  };
}

export const WEBSITE_CONFIGURATIONS: WebsiteConfiguration[] = [
  // ------------------------------------------------------------------ UP
  buildConfiguration({
    state: "UP",
    businessType: "pharmacy",
    modules: [
      "home",
      "about",
      "catalogue",
      "product-info",
      "prescription-info",
      "licence-details",
      "pharmacist-details",
      "weekly-stock",
      "website-updates",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "licenceNumber",
      "licenceHolderName",
      "licensedPremisesAddress",
      "pharmacistName",
      "pharmacistRegistrationNumber",
      "pharmacistPhoto",
      "weeklyStockData",
      "updateSchedule",
      "websiteUrlForPremises",
    ],
    recommendedOptionalModules: [
      "whatsapp-enquiry",
      "directions",
      "health-tips",
      "stock-pricing-disclosures",
    ],
    updatePolicy:
      "Weekly stock details and business information refreshed at least once a week; the website shows the last-updated date.",
    demoBusinessId: "up-pharmacy",
  }),
  buildConfiguration({
    state: "UP",
    businessType: "clinic",
    modules: [
      "home",
      "about",
      "doctor-profiles",
      "qualifications-registrations",
      "specialities",
      "consultation-info",
      "appointment-enquiry",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "doctorProfiles",
      "practitionerDetails",
      "services",
    ],
    recommendedOptionalModules: ["service-rates", "whatsapp-enquiry", "directions", "health-tips"],
    updatePolicy: "Keep doctor profiles, qualifications, consultation timings and services current whenever they change.",
    demoBusinessId: "up-clinic",
  }),
  buildConfiguration({
    state: "UP",
    businessType: "laboratory",
    modules: [
      "home",
      "about",
      "test-catalogue",
      "packages",
      "sample-collection",
      "test-preparation",
      "investigation-rates",
      "practitioner-details",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "testCatalogue",
      "packages",
      "preparationInstructions",
      "rateList",
      "practitionerDetails",
    ],
    recommendedOptionalModules: [
      "home-collection",
      "whatsapp-enquiry",
      "doctor-referral-desk",
      "directions",
    ],
    updatePolicy: "Keep the test catalogue, packages, rates and preparation instructions current whenever they change.",
    demoBusinessId: "up-laboratory",
  }),
  buildConfiguration({
    state: "UP",
    businessType: "diagnostic",
    modules: [
      "home",
      "about",
      "imaging-services",
      "scan-info",
      "preparation-instructions",
      "service-rates",
      "centre-details",
      "practitioner-details",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "services",
      "preparationInstructions",
      "rateList",
      "practitionerDetails",
    ],
    recommendedOptionalModules: ["doctor-referral-desk", "whatsapp-enquiry", "directions", "health-tips"],
    updatePolicy: "Keep imaging services, preparation instructions and rates current whenever they change.",
    demoBusinessId: "up-diagnostic",
  }),

  // ---------------------------------------------------------- Maharashtra
  buildConfiguration({
    state: "MH",
    businessType: "pharmacy",
    modules: [
      "home",
      "about",
      "catalogue",
      "product-info",
      "prescription-info",
      "stock-visibility",
      "licence-details",
      "pharmacist-details",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "licenceNumber",
      "licenceHolderName",
      "licensedPremisesAddress",
      "pharmacistName",
      "pharmacistRegistrationNumber",
    ],
    recommendedOptionalModules: ["whatsapp-enquiry", "directions", "health-tips"],
    updatePolicy:
      "Stock availability refreshed regularly (weekly recommended). No Maharashtra website-disclosure rule identified for standalone retail chemists.",
    demoBusinessId: "mh-pharmacy",
  }),
  buildConfiguration({
    state: "MH",
    businessType: "clinic",
    modules: [
      "home",
      "about",
      "doctor-profiles",
      "qualifications-registrations",
      "specialities",
      "consultation-info",
      "appointment-enquiry",
      "registration-details",
      "service-rates",
      "patient-rights-billing",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "doctorProfiles",
      "practitionerDetails",
      "services",
      "registrationNumber",
      "registrationAuthority",
      "rateList",
      "patientRightsBilling",
    ],
    recommendedOptionalModules: ["whatsapp-enquiry", "directions", "health-tips"],
    updatePolicy:
      "Review registration details, doctor credentials, rates and patient-rights information at least every six months, and whenever they change.",
    demoBusinessId: "mh-clinic",
  }),
  buildConfiguration({
    state: "MH",
    businessType: "laboratory",
    modules: [
      "home",
      "about",
      "test-catalogue",
      "packages",
      "sample-collection",
      "test-preparation",
      "investigation-rates",
      "registration-details",
      "practitioner-details",
      "patient-rights-billing",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "testCatalogue",
      "packages",
      "preparationInstructions",
      "rateList",
      "practitionerDetails",
      "registrationNumber",
      "registrationAuthority",
      "patientRightsBilling",
    ],
    recommendedOptionalModules: [
      "home-collection",
      "whatsapp-enquiry",
      "doctor-referral-desk",
      "directions",
    ],
    updatePolicy:
      "Review registration details, practitioner credentials, test rates and patient-rights information at least every six months, and whenever they change.",
    demoBusinessId: "mh-laboratory",
  }),
  buildConfiguration({
    state: "MH",
    businessType: "diagnostic",
    modules: [
      "home",
      "about",
      "imaging-services",
      "scan-info",
      "preparation-instructions",
      "service-rates",
      "centre-details",
      "practitioner-details",
      "registration-details",
      "patient-rights-billing",
      "contact",
    ],
    requiredInfoFields: [
      "businessName",
      "address",
      "phone",
      "email",
      "openingHours",
      "services",
      "preparationInstructions",
      "rateList",
      "practitionerDetails",
      "registrationNumber",
      "registrationAuthority",
      "patientRightsBilling",
    ],
    recommendedOptionalModules: ["doctor-referral-desk", "whatsapp-enquiry", "directions"],
    updatePolicy:
      "Review registration details, practitioner credentials, scan rates and patient-rights information at least every six months, and whenever they change.",
    demoBusinessId: "mh-diagnostic",
  }),
];

// Fail fast (in dev, build and the browser) if a configuration ever references a
// module, info field or optional module that is not valid for its business type.
function assertConfigurationIntegrity(configurations: WebsiteConfiguration[]): void {
  for (const config of configurations) {
    for (const moduleId of config.modules) {
      if (!moduleBelongsTo(moduleId, config.businessType)) {
        throw new Error(
          `Invalid configuration ${config.key}: module "${moduleId}" does not belong to business type "${config.businessType}".`,
        );
      }
    }
    for (const fieldId of config.requiredInfoFields) {
      const field = INFO_FIELDS[fieldId];
      if (!field) {
        throw new Error(`Invalid configuration ${config.key}: unknown info field "${fieldId}".`);
      }
      if (!field.businessTypes.includes(config.businessType)) {
        throw new Error(
          `Invalid configuration ${config.key}: info field "${fieldId}" does not belong to "${config.businessType}".`,
        );
      }
    }
    for (const optionalId of config.recommendedOptionalModules) {
      const optional = OPTIONAL_MODULES[optionalId];
      if (!optional || !optional.businessTypes.includes(config.businessType)) {
        throw new Error(
          `Invalid configuration ${config.key}: optional module "${optionalId}" does not belong to "${config.businessType}".`,
        );
      }
    }
    for (const moduleId of config.modules) {
      if (!MODULE_DEFINITIONS[moduleId]) {
        throw new Error(`Invalid configuration ${config.key}: unknown module "${moduleId}".`);
      }
    }
  }
}

assertConfigurationIntegrity(WEBSITE_CONFIGURATIONS);

const CONFIGURATION_BY_KEY: Record<string, WebsiteConfiguration> = Object.fromEntries(
  WEBSITE_CONFIGURATIONS.map((config) => [config.key, config]),
);

export function configurationKey(state: StateCode, businessType: BusinessTypeId): string {
  return `${state}:${businessType}`;
}

/** Throws if the combination is unknown — callers validate URL params first. */
export function getWebsiteConfiguration(
  state: StateCode,
  businessType: BusinessTypeId,
): WebsiteConfiguration {
  const config = CONFIGURATION_BY_KEY[configurationKey(state, businessType)];
  if (!config) {
    throw new Error(`No website configuration for ${state}/${businessType}`);
  }
  return config;
}

export function hasModule(config: WebsiteConfiguration, moduleId: ModuleId): boolean {
  return config.modules.includes(moduleId);
}

export function enabledModules(config: WebsiteConfiguration) {
  return config.modules.map((id) => MODULE_DEFINITIONS[id]);
}

export function enabledSectionModules(config: WebsiteConfiguration) {
  return config.modules.filter((id) => MODULE_DEFINITIONS[id].kind === "section" && id !== "home");
}

export function requiredInfoFields(config: WebsiteConfiguration) {
  return config.requiredInfoFields.map((id) => INFO_FIELDS[id]);
}

export function recommendedOptionalModules(config: WebsiteConfiguration) {
  return config.recommendedOptionalModules.map((id) => OPTIONAL_MODULES[id]);
}

/** Safe lookup for URL params. */
export function findWebsiteConfigurationByPath(
  stateSlug: string | undefined,
  businessSlug: string | undefined,
): WebsiteConfiguration | undefined {
  return WEBSITE_CONFIGURATIONS.find(
    (config) =>
      STATE_BY_CODE[config.state].slug === stateSlug?.toLowerCase() &&
      config.businessType === businessSlug?.toLowerCase(),
  );
}

export { BUSINESS_TYPES, STATES };
