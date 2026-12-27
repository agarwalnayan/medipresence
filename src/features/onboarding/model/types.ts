import type { BusinessTypeId, ModuleId, StateCode, TemplateId } from "../../../config/types";

/**
 * The onboarding project is the single source of truth for a website an owner
 * is configuring in this demo session. It is plain typed data with no React
 * dependencies, and it is never sent to a backend or written to permanent
 * storage.
 */

export interface BusinessInformation {
  businessName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  openingHours: string;
}

export interface Branding {
  logoDataUrl: string;
  logoFileName: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface WebsiteContent {
  heroHeading: string;
  heroDescription: string;
  description: string;
}

export interface ProductEntry {
  id: string;
  name: string;
  brand: string;
  category: string;
  pack: string;
  price: string;
  mrp: string;
  prescription: boolean;
  stockStatus: "available" | "limited" | "unavailable";
  stockNote: string;
}

export interface LicenceInput {
  licenceNumber: string;
  licenceHolderName: string;
  licensedPremises: string;
  issuingAuthority: string;
}

export interface PharmacistInput {
  name: string;
  registrationNumber: string;
  qualification: string;
  council: string;
  timings: string;
  photoDataUrl: string;
  photoFileName: string;
}

export interface PractitionerEntry {
  id: string;
  name: string;
  role: string;
  qualification: string;
  registrationNumber: string;
  council: string;
  specialities: string;
}

export interface ServiceEntry {
  id: string;
  name: string;
  description: string;
  duration: string;
  rate: string;
}

export interface RateEntry {
  id: string;
  name: string;
  rate: string;
  note: string;
}

export interface TestEntry {
  id: string;
  name: string;
  category: string;
  description: string;
  sampleType: string;
  reportTime: string;
  preparation: string;
  rate: string;
}

export interface PackageEntry {
  id: string;
  name: string;
  description: string;
  includes: string;
  rate: string;
  strikeRate: string;
  preparation: string;
}

export interface ImagingServiceEntry {
  id: string;
  name: string;
  modality: string;
  description: string;
  duration: string;
  reportTime: string;
  rate: string;
  preparation: string;
  note: string;
}

export interface ConsultationInput {
  timings: string;
  fee: string;
  bookingNote: string;
  bringAlong: string;
}

export interface SampleCollectionInput {
  intro: string;
  homeCollectionAvailable: boolean;
  homeCollectionNote: string;
  reportDelivery: string;
}

export interface RegistrationInput {
  number: string;
  authority: string;
  validUntil: string;
}

export interface PatientRightsInput {
  rights: string;
  billing: string;
  grievance: string;
}

export interface CentreInput {
  intro: string;
  equipment: string;
  accreditations: string;
}

export interface OperationsInput {
  updateSchedule: string;
  websiteUrl: string;
}

/**
 * Business-specific content. Only the slices relevant to the active business
 * type are ever rendered in the onboarding UI, but keeping one typed container
 * makes saving and partial updates simple.
 */
export interface BusinessContent {
  products: ProductEntry[];
  licence: LicenceInput;
  pharmacist: PharmacistInput;
  operations: OperationsInput;
  practitioners: PractitionerEntry[];
  services: ServiceEntry[];
  rates: RateEntry[];
  consultation: ConsultationInput;
  tests: TestEntry[];
  packages: PackageEntry[];
  sampleCollection: SampleCollectionInput;
  imagingServices: ImagingServiceEntry[];
  diagnosticPrepNotes: string;
  registration: RegistrationInput;
  patientRights: PatientRightsInput;
  centre: CentreInput;
}

export type OnboardingStepId = "business" | "details" | "preview";

export interface StepCompletion {
  complete: boolean;
  completedRequired: number;
  totalRequired: number;
}

export interface CompletionStatus {
  state: "not-started" | "in-progress" | "complete";
  completedRequired: number;
  totalRequired: number;
  percent: number;
  steps: Record<OnboardingStepId, StepCompletion>;
  /** Matrix required-information labels that are still missing. */
  missingLabels: string[];
}

export interface PreviewConfiguration {
  configKey: string;
  template: TemplateId;
  layout: TemplateId;
  /** Path where the preview is mounted, e.g. "/setup/up/pharmacy/preview". */
  basePath: string;
}

export interface WebsiteProject {
  id: string;
  state: StateCode;
  businessType: BusinessTypeId;
  createdAt: string;
  updatedAt: string;
  businessInformation: BusinessInformation;
  branding: Branding;
  content: WebsiteContent;
  modules: ModuleId[];
  businessContent: BusinessContent;
  completionStatus: CompletionStatus;
  previewConfiguration: PreviewConfiguration;
}

/** Step summary used by the progress indicator and landing page. */
export interface OnboardingStepDefinition {
  id: OnboardingStepId;
  label: string;
  shortLabel: string;
  description: string;
  /** Path segment appended to `/setup/:state/:businessType`. */
  segment: string;
}
