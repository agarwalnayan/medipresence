import type { BusinessTypeId, StateCode } from "../../config/types";

/**
 * Every record here is fictional sample content used for demonstrations.
 * `isSample` is always true and wording must never imply a real licence,
 * registration, professional or regulatory approval.
 */

export type SampleStockStatus = "available" | "limited" | "unavailable";

export interface DemoStockEntry {
  productId: string;
  status: SampleStockStatus;
  note?: string;
}

export interface DemoStockSnapshot {
  /** Human-readable period label, e.g. "Week of 21–27 December 2026 (sample)". */
  weekLabel: string;
  updatedOn: string;
  nextUpdateDue: string;
  entries: DemoStockEntry[];
}

export interface DemoLicence {
  licenceNumber: string;
  licenceHolderName: string;
  licensedPremises: string;
  issuingAuthority: string;
}

export interface DemoPharmacist {
  name: string;
  registrationNumber: string;
  qualification: string;
  council: string;
  timings: string;
  photoNote: string;
  /** Owner-uploaded local preview (data URL) — only set in an owner preview. */
  photo?: string;
}

export interface DemoPractitioner {
  name: string;
  role: string;
  qualification: string;
  registrationNumber: string;
  council: string;
  specialities: string[];
}

export interface DemoRegistration {
  number: string;
  authority: string;
  validUntil: string;
}

export interface DemoConsultation {
  timings: string;
  fee: string;
  bookingNote: string;
  bringAlong: string[];
  telemedicineNote: string;
}

export interface DemoSampleCollection {
  intro: string;
  items: { title: string; body: string }[];
}

export interface DemoCentreDetails {
  intro: string;
  equipment: string[];
  credentials: { label: string; value: string; note: string }[];
}

export interface DemoPatientRights {
  intro: string;
  rights: string[];
  billing: string[];
  grievance: string;
}

export interface DemoBusiness {
  id: string;
  state: StateCode;
  businessType: BusinessTypeId;
  isSample: true;
  name: string;
  initials: string;
  tagline: string;
  established: string;
  about: string[];
  addressLine1: string;
  addressLine2: string;
  city: string;
  stateName: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: { days: string; time: string }[];
  /** Full, plain-language demo disclaimer shown in the footer. */
  disclaimer: string;
  heroImage: string;
  heroImageAlt: string;
  heroEyebrow: string;
  heroHeading: string;
  heroSubheading: string;
  /** Short, non-numeric trust statements. No invented statistics or awards. */
  trustPoints: string[];
  licence?: DemoLicence;
  pharmacist?: DemoPharmacist;
  stock?: DemoStockSnapshot;
  registration?: DemoRegistration;
  practitioners?: DemoPractitioner[];
  consultation?: DemoConsultation;
  sampleCollection?: DemoSampleCollection;
  centreDetails?: DemoCentreDetails;
  patientRights?: DemoPatientRights;
}

/** Standard footer disclaimer for clinical business types. */
export function sampleBusinessDisclaimer(name: string, label: string): string {
  return (
    `${name} is a fictional ${label} used for demonstration purposes. ` +
    "All names, licence or registration numbers, qualifications, rates and services are sample content. " +
    "Replace them with verified business details before publishing. Nothing here is a claim of legal compliance or government approval."
  );
}

/** Standard footer disclaimer for pharmacies. */
export function samplePharmacyDisclaimer(name: string): string {
  return (
    `${name} is a fictional pharmacy used for demonstration purposes. ` +
    "No medicines are sold, no prescriptions are processed or stored, and no orders are fulfilled. " +
    "Licence and pharmacist details are sample entries — replace them with verified business details."
  );
}
