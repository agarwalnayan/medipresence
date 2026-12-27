import type { WebsiteConfiguration } from "../../../config/types";
import type {
  CompletionStatus,
  StepCompletion,
  WebsiteProject,
} from "../model/types";

/** Splits multi-line owner input into trimmed non-empty entries. */
export function toLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Splits comma-separated owner input into trimmed non-empty entries. */
export function toCommaList(value: string): string[] {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Parses a money input such as "₹1,200" or "300" into a number, or null. */
export function parseAmount(value: string): number | null {
  const cleaned = value.replace(/[₹,\s]/g, "");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function isFilled(value: string | undefined | null): boolean {
  return Boolean(value && value.trim().length > 0);
}

function everyEntry<T>(list: T[], predicate: (entry: T) => boolean): boolean {
  return list.length > 0 && list.every(predicate);
}

function validProducts(project: WebsiteProject): boolean {
  return everyEntry(
    project.businessContent.products,
    (p) => isFilled(p.name) && isFilled(p.pack) && parseAmount(p.price) !== null,
  );
}

function validPractitioners(project: WebsiteProject): boolean {
  return everyEntry(
    project.businessContent.practitioners,
    (p) =>
      isFilled(p.name) &&
      isFilled(p.role) &&
      isFilled(p.qualification) &&
      isFilled(p.registrationNumber),
  );
}

function validClinicServices(project: WebsiteProject): boolean {
  return everyEntry(
    project.businessContent.services,
    (s) => isFilled(s.name) && isFilled(s.description) && isFilled(s.duration),
  );
}

function validRates(project: WebsiteProject): boolean {
  return everyEntry(project.businessContent.rates, (r) => isFilled(r.name) && parseAmount(r.rate) !== null);
}

function validTests(project: WebsiteProject, requirePreparation = false): boolean {
  return everyEntry(
    project.businessContent.tests,
    (t) =>
      isFilled(t.name) &&
      isFilled(t.category) &&
      isFilled(t.sampleType) &&
      isFilled(t.reportTime) &&
      parseAmount(t.rate) !== null &&
      (!requirePreparation || isFilled(t.preparation)),
  );
}

function validPackages(project: WebsiteProject, requireRate = true): boolean {
  return everyEntry(
    project.businessContent.packages,
    (p) =>
      isFilled(p.name) &&
      isFilled(p.includes) &&
      (!requireRate || parseAmount(p.rate) !== null),
  );
}

function validImaging(project: WebsiteProject): boolean {
  return everyEntry(
    project.businessContent.imagingServices,
    (s) =>
      isFilled(s.name) &&
      isFilled(s.modality) &&
      isFilled(s.description) &&
      isFilled(s.duration) &&
      isFilled(s.reportTime) &&
      parseAmount(s.rate) !== null &&
      isFilled(s.preparation),
  );
}

/**
 * Evaluates one required-information item from the website configuration's
 * requirements matrix against the project. This is what makes completion
 * status follow the matrix rather than a hand-maintained checklist.
 */
export function isInfoFieldComplete(
  infoId: string,
  project: WebsiteProject,
  businessType: WebsiteProject["businessType"],
): boolean {
  const info = project.businessInformation;
  const content = project.businessContent;

  switch (infoId) {
    case "businessName":
      return isFilled(info.businessName);
    case "address":
      return isFilled(info.address);
    case "phone":
      return isFilled(info.phone);
    case "email":
      return isFilled(info.email);
    case "openingHours":
      return isFilled(info.openingHours);
    case "licenceNumber":
      return isFilled(content.licence.licenceNumber);
    case "licenceHolderName":
      return isFilled(content.licence.licenceHolderName);
    case "licensedPremisesAddress":
      return isFilled(content.licence.licensedPremises);
    case "pharmacistName":
      return isFilled(content.pharmacist.name);
    case "pharmacistRegistrationNumber":
      return isFilled(content.pharmacist.registrationNumber);
    case "pharmacistPhoto":
      return isFilled(content.pharmacist.photoDataUrl);
    case "weeklyStockData":
      return validProducts(project);
    case "updateSchedule":
      return isFilled(content.operations.updateSchedule);
    case "websiteUrlForPremises":
      return isFilled(content.operations.websiteUrl);
    case "registrationNumber":
      return isFilled(content.registration.number);
    case "registrationAuthority":
      return isFilled(content.registration.authority);
    case "practitionerDetails":
    case "doctorProfiles":
      return validPractitioners(project);
    case "services":
      return businessType === "diagnostic" ? validImaging(project) : validClinicServices(project);
    case "rateList":
      if (businessType === "clinic") return validRates(project);
      if (businessType === "laboratory") return validTests(project) && validPackages(project);
      if (businessType === "diagnostic") return validImaging(project);
      return false;
    case "testCatalogue":
      return validTests(project, false);
    case "packages":
      return validPackages(project, true);
    case "preparationInstructions":
      if (businessType === "laboratory") return validTests(project, true);
      if (businessType === "diagnostic") return validImaging(project);
      return true;
    case "patientRightsBilling":
      return isFilled(content.patientRights.rights);
    // Common onboarding fields that are not tied to a matrix item.
    case "tagline":
      return isFilled(info.tagline);
    case "whatsapp":
      return isFilled(info.whatsapp);
    case "description":
      return isFilled(project.content.description);
    case "logo":
      return isFilled(project.branding.logoDataUrl);
    default:
      return true;
  }
}

/** Matrix info fields collected in the first ("Business information") step. */
export const BUSINESS_STEP_INFO_FIELDS = [
  "businessName",
  "address",
  "phone",
  "email",
  "openingHours",
] as const;

const STEP_LABELS: Record<string, string> = {
  businessName: "Business name",
  address: "Full address",
  phone: "Phone number",
  email: "Email address",
  openingHours: "Opening hours",
  licenceNumber: "Drug licence number",
  licenceHolderName: "Licence holder name",
  licensedPremisesAddress: "Licensed premises address",
  pharmacistName: "Appointed pharmacist name",
  pharmacistRegistrationNumber: "Pharmacist registration number",
  pharmacistPhoto: "Pharmacist photograph",
  weeklyStockData: "Products and stock list",
  updateSchedule: "Website update schedule",
  websiteUrlForPremises: "Website URL for counter display",
  registrationNumber: "Clinical establishment registration number",
  registrationAuthority: "Registering authority & validity",
  practitionerDetails: "Practitioner names, qualifications & registrations",
  doctorProfiles: "Doctor profiles",
  services: "Services offered",
  testCatalogue: "Test catalogue",
  packages: "Health packages",
  preparationInstructions: "Preparation instructions",
  rateList: "Rate list",
  patientRightsBilling: "Patient rights & billing information",
};

export function infoFieldLabel(infoId: string, fallback: string): string {
  return STEP_LABELS[infoId] ?? fallback;
}

function projectTouched(project: WebsiteProject): boolean {
  const { businessInformation: info, content, branding, businessContent: bc } = project;
  return Boolean(
    isFilled(info.businessName) ||
      isFilled(info.tagline) ||
      isFilled(info.address) ||
      isFilled(info.phone) ||
      isFilled(info.email) ||
      isFilled(info.whatsapp) ||
      isFilled(info.openingHours) ||
      isFilled(content.heroHeading) ||
      isFilled(content.heroDescription) ||
      isFilled(content.description) ||
      isFilled(branding.logoDataUrl) ||
      bc.products.length ||
      bc.practitioners.length ||
      bc.services.length ||
      bc.rates.length ||
      bc.tests.length ||
      bc.packages.length ||
      bc.imagingServices.length,
  );
}

/**
 * Computes completion from the configuration's required info fields. Business
 * step completion covers the five common contact fields; everything else is
 * collected under "Branding & content".
 */
export function computeCompletion(
  project: WebsiteProject,
  config: WebsiteConfiguration,
): CompletionStatus {
  const businessRequired = config.requiredInfoFields.filter((id) =>
    (BUSINESS_STEP_INFO_FIELDS as readonly string[]).includes(id),
  );
  const detailsRequired = config.requiredInfoFields.filter(
    (id) => !(BUSINESS_STEP_INFO_FIELDS as readonly string[]).includes(id),
  );

  const isComplete = (infoId: string) =>
    isInfoFieldComplete(infoId, project, config.businessType);

  const businessCompleted = businessRequired.filter(isComplete).length;
  const detailsCompleted = detailsRequired.filter(isComplete).length;
  const totalRequired = config.requiredInfoFields.length;
  const completedRequired = businessCompleted + detailsCompleted;
  const percent = totalRequired === 0 ? 0 : Math.round((completedRequired / totalRequired) * 100);
  const complete = totalRequired > 0 && completedRequired === totalRequired;

  const businessStep: StepCompletion = {
    complete: businessRequired.length > 0 && businessCompleted === businessRequired.length,
    completedRequired: businessCompleted,
    totalRequired: businessRequired.length,
  };
  const detailsStep: StepCompletion = {
    complete: detailsRequired.length > 0 && detailsCompleted === detailsRequired.length,
    completedRequired: detailsCompleted,
    totalRequired: detailsRequired.length,
  };

  const missingLabels = config.requiredInfoFields
    .filter((id) => !isComplete(id))
    .map((id) => {
      const field = config.requiredInfoFields.includes(id) ? infoFieldLabel(id, id) : id;
      return field;
    });

  const state: CompletionStatus["state"] =
    complete ? "complete" : completedRequired === 0 && !projectTouched(project) ? "not-started" : "in-progress";

  return {
    state,
    completedRequired,
    totalRequired,
    percent,
    steps: {
      business: businessStep,
      details: detailsStep,
      preview: {
        complete: complete,
        completedRequired: complete ? 1 : 0,
        totalRequired: 1,
      },
    },
    missingLabels,
  };
}
