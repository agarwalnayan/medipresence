import type { BusinessTypeId, ModuleId, WebsiteConfiguration } from "../../../config/types";
import type { OnboardingStepDefinition } from "../model/types";

export const ONBOARDING_STEPS: OnboardingStepDefinition[] = [
  {
    id: "business",
    label: "Business information",
    shortLabel: "Business",
    description: "Your business name, contact details and opening hours.",
    segment: "business",
  },
  {
    id: "details",
    label: "Branding & content",
    shortLabel: "Details",
    description: "Logo, colours, website wording and your business-specific sections.",
    segment: "details",
  },
  {
    id: "preview",
    label: "Preview",
    shortLabel: "Preview",
    description: "See your information inside the existing MediPresence template.",
    segment: "preview",
  },
];

/** `/setup/:stateSlug/:businessType` */
export function setupBasePath(stateSlug: string, businessType: string): string {
  return `/setup/${stateSlug}/${businessType}`;
}

export function setupStepPath(
  stateSlug: string,
  businessType: string,
  step: OnboardingStepDefinition["id"],
  hash?: string,
): string {
  const stepDef = ONBOARDING_STEPS.find((item) => item.id === step);
  const base = `${setupBasePath(stateSlug, businessType)}${step === "preview" ? "/preview" : `/${stepDef?.segment ?? ""}`}`;
  return hash ? `${base}#${hash}` : base;
}

export interface DetailsSectionDefinition {
  id: string;
  title: string;
  description: string;
  businessTypes: BusinessTypeId[];
  /** Enabled modules this section publishes to (used to surface matrix notes). */
  requirementModules?: ModuleId[];
  /** Tab label on desktop. */
  navLabel: string;
}

/**
 * Sections of the "Branding & content" step, in display order. The page filters
 * this list by business type and by the active configuration's enabled modules
 * so owners only see sections relevant to their website.
 */
export const DETAILS_SECTIONS: DetailsSectionDefinition[] = [
  {
    id: "branding",
    title: "Branding",
    description: "Logo, colours and how your business is named across the website.",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    navLabel: "Branding",
  },
  {
    id: "hero",
    title: "Home page & about text",
    description: "The welcome message visitors see first, and the story behind your business.",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    navLabel: "Wording",
  },
  {
    id: "licence",
    title: "Drug licence details",
    description: "The licence information visitors can check before they visit.",
    businessTypes: ["pharmacy"],
    requirementModules: ["licence-details"],
    navLabel: "Licence",
  },
  {
    id: "pharmacist",
    title: "Appointed pharmacist",
    description: "Who is responsible for dispensing medicines at the store.",
    businessTypes: ["pharmacy"],
    requirementModules: ["pharmacist-details"],
    navLabel: "Pharmacist",
  },
  {
    id: "products",
    title: "Products & stock",
    description: "The products shown in the catalogue, with pack sizes, prices and availability.",
    businessTypes: ["pharmacy"],
    requirementModules: ["catalogue", "stock-visibility", "weekly-stock"],
    navLabel: "Products",
  },
  {
    id: "operations",
    title: "Update schedule & counter link",
    description: "Internal checklist details for keeping the website current.",
    businessTypes: ["pharmacy"],
    requirementModules: ["website-updates"],
    navLabel: "Schedule",
  },
  {
    id: "practitioners",
    title: "Doctors & practitioners",
    description: "Names, roles, qualifications and council registration details.",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    requirementModules: ["doctor-profiles", "qualifications-registrations", "practitioner-details"],
    navLabel: "Practitioners",
  },
  {
    id: "services",
    title: "Services offered",
    description: "The consultations and services patients can come to you for.",
    businessTypes: ["clinic"],
    requirementModules: ["specialities"],
    navLabel: "Services",
  },
  {
    id: "consultation",
    title: "Consultation information",
    description: "Timings, fees and what patients should bring to their visit.",
    businessTypes: ["clinic"],
    requirementModules: ["consultation-info"],
    navLabel: "Consultation",
  },
  {
    id: "rates",
    title: "Consultation & procedure rates",
    description: "The charges patients can expect before they visit.",
    businessTypes: ["clinic"],
    requirementModules: ["service-rates"],
    navLabel: "Rates",
  },
  {
    id: "tests",
    title: "Test catalogue",
    description: "Tests offered, with sample type, report time, preparation notes and rates.",
    businessTypes: ["laboratory"],
    requirementModules: ["test-catalogue", "investigation-rates", "test-preparation"],
    navLabel: "Tests",
  },
  {
    id: "packages",
    title: "Health packages",
    description: "Bundles of tests offered together, with what each includes and the package rate.",
    businessTypes: ["laboratory"],
    requirementModules: ["packages"],
    navLabel: "Packages",
  },
  {
    id: "sample-collection",
    title: "Sample collection",
    description: "How samples are collected and how reports reach patients.",
    businessTypes: ["laboratory"],
    requirementModules: ["sample-collection"],
    navLabel: "Collection",
  },
  {
    id: "imaging-services",
    title: "Imaging & diagnostic services",
    description: "Scans and procedures offered, with duration, report time, fees and preparation steps.",
    businessTypes: ["diagnostic"],
    requirementModules: ["imaging-services", "scan-info", "service-rates", "preparation-instructions"],
    navLabel: "Services",
  },
  {
    id: "centre-details",
    title: "Centre details & credentials",
    description: "Equipment, facilities and registrations or accreditations you hold.",
    businessTypes: ["diagnostic"],
    requirementModules: ["centre-details"],
    navLabel: "Centre",
  },
  {
    id: "registration",
    title: "Registration details",
    description: "Clinical establishment registration information for your website.",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    requirementModules: ["registration-details"],
    navLabel: "Registration",
  },
  {
    id: "patient-rights",
    title: "Patient rights & billing",
    description: "Your patient-rights commitments, billing transparency and grievance contact.",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    requirementModules: ["patient-rights-billing"],
    navLabel: "Patient rights",
  },
];

/**
 * A details section is shown only when its business type matches and (when it
 * names requirement modules) at least one module is enabled for the
 * configuration. Sections without modules (branding, wording) are always shown.
 */
export function isDetailsSectionVisible(section: DetailsSectionDefinition, config: WebsiteConfiguration): boolean {
  if (!section.businessTypes.includes(config.businessType)) return false;
  if (!section.requirementModules || section.requirementModules.length === 0) return true;
  return section.requirementModules.some((id) => config.modules.includes(id));
}

export function visibleDetailsSections(config: WebsiteConfiguration): DetailsSectionDefinition[] {
  return DETAILS_SECTIONS.filter((section) => isDetailsSectionVisible(section, config));
}

/**
 * Requirement items from the matrix that explain why a details section exists.
 * Items stay classified exactly as in the matrix — pending-verification items
 * are surfaced with their pending wording, never promoted to confirmed law.
 */
export function requirementsForModules(
  config: WebsiteConfiguration,
  moduleIds: ModuleId[] | undefined,
) {
  if (!moduleIds || moduleIds.length === 0) return [];
  return config.requirements.filter(
    (item) =>
      item.audience === "website" &&
      item.websiteModule !== undefined &&
      (moduleIds as string[]).includes(item.websiteModule),
  );
}
