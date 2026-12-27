import type { BusinessTypeId, StateCode, WebsiteConfiguration } from "../../../config/types";
import type { BusinessContent, WebsiteProject } from "./types";
import { computeCompletion } from "../validation/completion";

/** Fixed category ids used by the pharmacy demo catalogue. */
export const PHARMACY_CATEGORIES = [
  { id: "pain-relief", name: "Pain Relief" },
  { id: "diabetes-care", name: "Diabetes Care" },
  { id: "vitamins-supplements", name: "Vitamins & Supplements" },
  { id: "derma-skincare", name: "Derma & Skincare" },
  { id: "child-care", name: "Child Care" },
  { id: "first-aid", name: "First Aid" },
  { id: "ortho-support", name: "Ortho Support" },
] as const;

/** Fixed category list used by the laboratory demo catalogue. */
export const LAB_TEST_CATEGORIES = [
  "Haematology",
  "Biochemistry",
  "Hormones",
  "Vitamins",
  "Clinical Pathology",
  "Microbiology",
] as const;

export const DEFAULT_BRANDING = {
  primaryColor: "#0f8a80",
  secondaryColor: "#1ea65f",
} as const;

let idCounter = 0;

/** Short unique id for list rows. Good enough for an in-memory demo session. */
export function makeRowId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}`;
}

export function createEmptyBusinessContent(): BusinessContent {
  return {
    products: [],
    licence: {
      licenceNumber: "",
      licenceHolderName: "",
      licensedPremises: "",
      issuingAuthority: "",
    },
    pharmacist: {
      name: "",
      registrationNumber: "",
      qualification: "",
      council: "",
      timings: "",
      photoDataUrl: "",
      photoFileName: "",
    },
    operations: { updateSchedule: "", websiteUrl: "" },
    practitioners: [],
    services: [],
    rates: [],
    consultation: { timings: "", fee: "", bookingNote: "", bringAlong: "" },
    tests: [],
    packages: [],
    sampleCollection: {
      intro: "",
      homeCollectionAvailable: false,
      homeCollectionNote: "",
      reportDelivery: "",
    },
    imagingServices: [],
    diagnosticPrepNotes: "",
    registration: { number: "", authority: "", validUntil: "" },
    patientRights: { rights: "", billing: "", grievance: "" },
    centre: { intro: "", equipment: "", accreditations: "" },
  };
}

export function previewBasePath(state: StateCode, businessType: BusinessTypeId): string {
  return `/setup/${state.toLowerCase()}/${businessType}/preview`;
}

export function createEmptyProject(config: WebsiteConfiguration): WebsiteProject {
  const now = new Date().toISOString();
  const base: WebsiteProject = {
    id: `project-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    state: config.state,
    businessType: config.businessType,
    createdAt: now,
    updatedAt: now,
    businessInformation: {
      businessName: "",
      tagline: "",
      address: "",
      phone: "",
      email: "",
      whatsapp: "",
      openingHours: "",
    },
    branding: {
      logoDataUrl: "",
      logoFileName: "",
      primaryColor: DEFAULT_BRANDING.primaryColor,
      secondaryColor: DEFAULT_BRANDING.secondaryColor,
    },
    content: {
      heroHeading: "",
      heroDescription: "",
      description: "",
    },
    modules: [...config.modules],
    businessContent: createEmptyBusinessContent(),
    completionStatus: {
      state: "not-started",
      completedRequired: 0,
      totalRequired: 0,
      percent: 0,
      steps: {
        business: { complete: false, completedRequired: 0, totalRequired: 0 },
        details: { complete: false, completedRequired: 0, totalRequired: 0 },
        preview: { complete: false, completedRequired: 0, totalRequired: 0 },
      },
      missingLabels: [],
    },
    previewConfiguration: {
      configKey: config.key,
      template: config.template,
      layout: config.layout,
      basePath: previewBasePath(config.state, config.businessType),
    },
  };

  return recomputeProject(base, config);
}

/** Returns a fresh copy with completion status recalculated from the matrix. */
export function recomputeProject(project: WebsiteProject, config: WebsiteConfiguration): WebsiteProject {
  return {
    ...project,
    completionStatus: computeCompletion(project, config),
  };
}

export function hasProjectData(project: WebsiteProject): boolean {
  const info = project.businessInformation;
  return Boolean(
    info.businessName.trim() ||
      info.address.trim() ||
      info.phone.trim() ||
      info.email.trim() ||
      info.openingHours.trim() ||
      info.tagline.trim() ||
      project.content.description.trim(),
  );
}
