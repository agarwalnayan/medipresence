import type {
  BusinessTypeId,
  ModuleId,
  StateCode,
  WebsiteConfiguration,
} from "../../../config/types";

/**
 * Declarative onboarding field catalogue. Field metadata (label, help text,
 * control type, conditional visibility, business-type scope) lives here so the
 * form components, progress indicators and dashboard read one definition.
 * Required / optional status is NOT stored here: it is derived per
 * configuration from the shared requirements matrix (see infoFields.ts).
 */

export type OnboardingFieldKind =
  | "text"
  | "textarea"
  | "email"
  | "tel"
  | "url"
  | "color"
  | "image"
  | "checkbox"
  | "select"
  | "list";

export interface FieldCondition {
  /** Visible when ANY of these config.requiredInfoFields is present. */
  anyRequiredInfo?: string[];
  /** Visible when ANY of these modules is enabled. */
  anyModule?: ModuleId[];
  /** Visible only in these states. */
  states?: StateCode[];
}

export interface OnboardingFieldDefinition {
  /** Dot-path key inside WebsiteProject. */
  key: string;
  label: string;
  kind: OnboardingFieldKind;
  step: "business" | "details";
  /** Section id on the page where the field is rendered. */
  section: string;
  businessTypes: BusinessTypeId[];
  help?: string;
  placeholder?: string;
  options?: readonly { value: string; label: string }[];
  condition?: FieldCondition;
  /** For list fields: the section id of the row editor. */
  listKind?: "products" | "practitioners" | "services" | "rates" | "tests" | "packages" | "imaging";
}

export const ONBOARDING_FIELDS: OnboardingFieldDefinition[] = [
  // ------------------------------------------------------- Business step
  {
    key: "businessInformation.businessName",
    label: "Business name",
    kind: "text",
    step: "business",
    section: "basics",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "e.g. Sunrise Pharmacy",
    help: "Use the name your customers know you by. It appears in the header, footer, page titles and contact sections.",
  },
  {
    key: "businessInformation.tagline",
    label: "Tagline",
    kind: "text",
    step: "business",
    section: "basics",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "e.g. Caring for your family's health",
    help: "Optional. A short line shown under your business name in the header.",
  },
  {
    key: "businessInformation.address",
    label: "Full address",
    kind: "textarea",
    step: "business",
    section: "contact",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "Shop / building, street, locality\nCity, State, PIN code",
    help: "Write the address as you would give it to a customer. Put the street or building on the first line.",
  },
  {
    key: "businessInformation.phone",
    label: "Phone number",
    kind: "tel",
    step: "business",
    section: "contact",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "e.g. +91 98765 43210",
    help: "Shown as a tap-to-call link on mobile phones.",
  },
  {
    key: "businessInformation.email",
    label: "Email address",
    kind: "email",
    step: "business",
    section: "contact",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "e.g. hello@yourbusiness.in",
    help: "Shown as a tap-to-email link.",
  },
  {
    key: "businessInformation.whatsapp",
    label: "WhatsApp number",
    kind: "tel",
    step: "business",
    section: "contact",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "e.g. +91 98765 43210",
    help: "Optional. Leave blank if you do not use WhatsApp for business.",
  },
  {
    key: "businessInformation.openingHours",
    label: "Opening hours",
    kind: "textarea",
    step: "business",
    section: "contact",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "Monday – Saturday: 9:00 AM – 9:00 PM\nSunday: 10:00 AM – 2:00 PM",
    help: "One line per schedule. These hours appear in the header, contact section and footer.",
  },

  // ------------------------------------------------ Details: branding
  {
    key: "branding.logoDataUrl",
    label: "Business logo",
    kind: "image",
    step: "details",
    section: "branding",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    help: "Optional. PNG, JPG or WebP up to 2 MB. The file stays in this browser tab and is never uploaded.",
  },
  {
    key: "branding.primaryColor",
    label: "Primary brand colour",
    kind: "color",
    step: "details",
    section: "branding",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    help: "Used for buttons, links, highlights and icons.",
  },
  {
    key: "branding.secondaryColor",
    label: "Secondary brand colour",
    kind: "color",
    step: "details",
    section: "branding",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    help: "Used for small accents such as savings labels and status highlights.",
  },

  // ----------------------------------------- Details: website content
  {
    key: "content.heroHeading",
    label: "Main headline",
    kind: "text",
    step: "details",
    section: "hero",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "e.g. Trusted medicines for your family",
    help: "Optional. A short welcome line for the top of your home page. If left blank, a simple line is created from your business name.",
  },
  {
    key: "content.heroDescription",
    label: "Introductory paragraph",
    kind: "textarea",
    step: "details",
    section: "hero",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "A sentence or two about what your business helps people with.",
    help: "Optional. Shown below the headline on the home page.",
  },
  {
    key: "content.description",
    label: "About your business",
    kind: "textarea",
    step: "details",
    section: "hero",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    placeholder: "Describe your business, your team and what visitors can expect.",
    help: "Optional. Used in the About section and the footer. Do not include patient details or medical records.",
  },

  // ---------------------------------------------- Details: pharmacy
  {
    key: "businessContent.licence.licenceNumber",
    label: "Drug licence number",
    kind: "text",
    step: "details",
    section: "licence",
    businessTypes: ["pharmacy"],
    placeholder: "As printed on your retail sale drug licence",
  },
  {
    key: "businessContent.licence.licenceHolderName",
    label: "Licence holder name",
    kind: "text",
    step: "details",
    section: "licence",
    businessTypes: ["pharmacy"],
    placeholder: "Name as printed on the drug licence",
  },
  {
    key: "businessContent.licence.licensedPremises",
    label: "Licensed premises address",
    kind: "textarea",
    step: "details",
    section: "licence",
    businessTypes: ["pharmacy"],
    placeholder: "Address exactly as on the drug licence",
  },
  {
    key: "businessContent.licence.issuingAuthority",
    label: "Issuing authority",
    kind: "text",
    step: "details",
    section: "licence",
    businessTypes: ["pharmacy"],
    placeholder: "e.g. State Drugs Control Department",
    help: "Optional. Shown with your licence details when provided.",
  },
  {
    key: "businessContent.pharmacist.name",
    label: "Appointed pharmacist name",
    kind: "text",
    step: "details",
    section: "pharmacist",
    businessTypes: ["pharmacy"],
    placeholder: "Name of the registered pharmacist appointed for the premises",
  },
  {
    key: "businessContent.pharmacist.registrationNumber",
    label: "Pharmacist registration number",
    kind: "text",
    step: "details",
    section: "pharmacist",
    businessTypes: ["pharmacy"],
    placeholder: "State Pharmacy Council registration number",
  },
  {
    key: "businessContent.pharmacist.qualification",
    label: "Qualification",
    kind: "text",
    step: "details",
    section: "pharmacist",
    businessTypes: ["pharmacy"],
    placeholder: "e.g. B.Pharm, Registered Pharmacist",
  },
  {
    key: "businessContent.pharmacist.council",
    label: "Registering council",
    kind: "text",
    step: "details",
    section: "pharmacist",
    businessTypes: ["pharmacy"],
    placeholder: "e.g. State Pharmacy Council",
  },
  {
    key: "businessContent.pharmacist.timings",
    label: "Usual timings at the store",
    kind: "text",
    step: "details",
    section: "pharmacist",
    businessTypes: ["pharmacy"],
    placeholder: "e.g. Mon–Sat, 9:00 AM – 6:00 PM",
  },
  {
    key: "businessContent.pharmacist.photoDataUrl",
    label: "Pharmacist photograph",
    kind: "image",
    step: "details",
    section: "pharmacist",
    businessTypes: ["pharmacy"],
    help: "Publish a photograph only with the pharmacist's consent. The file stays in this browser tab and is never uploaded.",
  },
  {
    key: "businessContent.products",
    label: "Products and stock",
    kind: "list",
    listKind: "products",
    step: "details",
    section: "products",
    businessTypes: ["pharmacy"],
    help: "List the products you want to show, with pack size, price and current availability.",
  },
  {
    key: "businessContent.operations.updateSchedule",
    label: "Who updates the website, and how often",
    kind: "text",
    step: "details",
    section: "operations",
    businessTypes: ["pharmacy"],
    placeholder: "e.g. Every Monday morning, by the store's pharmacist",
    condition: { anyRequiredInfo: ["updateSchedule"], states: ["UP"] },
    help: "This is an internal housekeeping note for the Uttar Pradesh checklist; it is not displayed on the website.",
  },
  {
    key: "businessContent.operations.websiteUrl",
    label: "Website address for your counter QR code",
    kind: "url",
    step: "details",
    section: "operations",
    businessTypes: ["pharmacy"],
    placeholder: "You will receive this after publishing — not shown on the website",
    condition: { anyRequiredInfo: ["websiteUrlForPremises"], states: ["UP"] },
    help: "Not displayed on the website. It is recorded here so you have it ready for display at the store.",
  },

  // ---------------------------------- Details: clinic / practitioners
  {
    key: "businessContent.practitioners",
    label: "Doctors and practitioners",
    kind: "list",
    listKind: "practitioners",
    step: "details",
    section: "practitioners",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    help: "Add each doctor or practitioner with their qualifications and council registration details.",
  },
  {
    key: "businessContent.services",
    label: "Services offered",
    kind: "list",
    listKind: "services",
    step: "details",
    section: "services",
    businessTypes: ["clinic"],
    condition: { anyModule: ["specialities"] },
    help: "Describe each consultation or service, how long it usually takes and what it covers.",
  },
  {
    key: "businessContent.consultation.timings",
    label: "Consultation timings",
    kind: "textarea",
    step: "details",
    section: "consultation",
    businessTypes: ["clinic"],
    condition: { anyModule: ["consultation-info"] },
    placeholder: "Mon–Sat: 9:00 AM – 2:00 PM and 5:00 PM – 8:30 PM",
  },
  {
    key: "businessContent.consultation.fee",
    label: "Consultation fee note",
    kind: "text",
    step: "details",
    section: "consultation",
    businessTypes: ["clinic"],
    condition: { anyModule: ["consultation-info"] },
    placeholder: "e.g. General consultation from ₹300",
  },
  {
    key: "businessContent.consultation.bookingNote",
    label: "How appointments work",
    kind: "textarea",
    step: "details",
    section: "consultation",
    businessTypes: ["clinic"],
    condition: { anyModule: ["consultation-info"] },
    placeholder: "e.g. Call reception to confirm a slot. Online enquiries are not appointments.",
  },
  {
    key: "businessContent.consultation.bringAlong",
    label: "What patients should bring",
    kind: "textarea",
    step: "details",
    section: "consultation",
    businessTypes: ["clinic"],
    condition: { anyModule: ["consultation-info"] },
    placeholder: "One item per line, e.g.\nPhoto ID\nPrevious prescriptions or reports",
  },
  {
    key: "businessContent.rates",
    label: "Consultation and procedure rates",
    kind: "list",
    listKind: "rates",
    step: "details",
    section: "rates",
    businessTypes: ["clinic"],
    condition: { anyModule: ["service-rates"] },
    help: "Common consultation and procedure charges. Keep these up to date whenever they change.",
  },

  // ------------------------------------------------- Details: laboratory
  {
    key: "businessContent.tests",
    label: "Tests offered",
    kind: "list",
    listKind: "tests",
    step: "details",
    section: "tests",
    businessTypes: ["laboratory"],
    condition: { anyModule: ["test-catalogue", "investigation-rates", "test-preparation"] },
    help: "Add each test with its category, sample needed, report time, preparation instructions and rate.",
  },
  {
    key: "businessContent.packages",
    label: "Health packages",
    kind: "list",
    listKind: "packages",
    step: "details",
    section: "packages",
    businessTypes: ["laboratory"],
    condition: { anyModule: ["packages"] },
    help: "Bundle tests that are usually advised together and show what each package includes.",
  },
  {
    key: "businessContent.sampleCollection.intro",
    label: "Sample collection introduction",
    kind: "textarea",
    step: "details",
    section: "sample-collection",
    businessTypes: ["laboratory"],
    condition: { anyModule: ["sample-collection"] },
    placeholder: "e.g. Samples are collected at the laboratory counter during opening hours.",
  },
  {
    key: "businessContent.sampleCollection.homeCollectionAvailable",
    label: "Home sample collection is available",
    kind: "checkbox",
    step: "details",
    section: "sample-collection",
    businessTypes: ["laboratory"],
    condition: { anyModule: ["sample-collection"] },
  },
  {
    key: "businessContent.sampleCollection.homeCollectionNote",
    label: "Home collection details",
    kind: "text",
    step: "details",
    section: "sample-collection",
    businessTypes: ["laboratory"],
    condition: { anyModule: ["sample-collection"] },
    placeholder: "e.g. Within 8 km, 7:00 AM – 10:00 AM. Call to request a visit.",
  },
  {
    key: "businessContent.sampleCollection.reportDelivery",
    label: "How reports are delivered",
    kind: "text",
    step: "details",
    section: "sample-collection",
    businessTypes: ["laboratory"],
    condition: { anyModule: ["sample-collection"] },
    placeholder: "e.g. Collect from the counter, or by email to the address you provide in person.",
  },

  // ------------------------------------------------- Details: diagnostic
  {
    key: "businessContent.imagingServices",
    label: "Imaging and diagnostic services",
    kind: "list",
    listKind: "imaging",
    step: "details",
    section: "imaging-services",
    businessTypes: ["diagnostic"],
    condition: { anyModule: ["imaging-services", "scan-info", "service-rates", "preparation-instructions"] },
    help: "Add each scan or diagnostic procedure, how long it takes, when the report is ready, its rate and preparation steps.",
  },
  {
    key: "businessContent.diagnosticPrepNotes",
    label: "General notes for every visit",
    kind: "textarea",
    step: "details",
    section: "imaging-services",
    businessTypes: ["diagnostic"],
    condition: { anyModule: ["preparation-instructions"] },
    placeholder: "One note per line, e.g.\nCarry your doctor's prescription and photo ID.",
  },
  {
    key: "businessContent.centre.intro",
    label: "About the centre",
    kind: "textarea",
    step: "details",
    section: "centre-details",
    businessTypes: ["diagnostic"],
    condition: { anyModule: ["centre-details"] },
    placeholder: "A short description of your centre and facilities.",
  },
  {
    key: "businessContent.centre.equipment",
    label: "Equipment at the centre",
    kind: "textarea",
    step: "details",
    section: "centre-details",
    businessTypes: ["diagnostic"],
    condition: { anyModule: ["centre-details"] },
    placeholder: "One item per line, e.g.\nDigital X-ray unit",
  },
  {
    key: "businessContent.centre.accreditations",
    label: "Registrations and accreditations you hold",
    kind: "textarea",
    step: "details",
    section: "centre-details",
    businessTypes: ["diagnostic"],
    condition: { anyModule: ["centre-details"] },
    placeholder: "One per line, e.g.\nPCPNDT registration: <number>\nAERB registration: <number>",
    help: "Add only registrations you currently hold and can verify. Leave blank if none. Do not enter sample numbers.",
  },

  // ---------------------- Details: clinical transparency (state-specific)
  {
    key: "businessContent.registration.number",
    label: "Clinical establishment registration number",
    kind: "text",
    step: "details",
    section: "registration",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    condition: { anyRequiredInfo: ["registrationNumber", "registrationAuthority"], anyModule: ["registration-details"] },
    placeholder: "Registration number issued by the competent authority",
  },
  {
    key: "businessContent.registration.authority",
    label: "Registering authority",
    kind: "text",
    step: "details",
    section: "registration",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    condition: { anyRequiredInfo: ["registrationNumber", "registrationAuthority"], anyModule: ["registration-details"] },
    placeholder: "Authority name and registration date",
  },
  {
    key: "businessContent.registration.validUntil",
    label: "Valid until",
    kind: "text",
    step: "details",
    section: "registration",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    condition: { anyRequiredInfo: ["registrationNumber", "registrationAuthority"], anyModule: ["registration-details"] },
    placeholder: "e.g. 31 March 2028",
  },
  {
    key: "businessContent.patientRights.rights",
    label: "Patient rights commitments",
    kind: "textarea",
    step: "details",
    section: "patient-rights",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    condition: { anyRequiredInfo: ["patientRightsBilling"], anyModule: ["patient-rights-billing"] },
    placeholder: "One commitment per line, e.g.\nTo be treated with dignity and respect.\nTo be informed about expected costs.",
  },
  {
    key: "businessContent.patientRights.billing",
    label: "Billing transparency commitments",
    kind: "textarea",
    step: "details",
    section: "patient-rights",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    condition: { anyRequiredInfo: ["patientRightsBilling"], anyModule: ["patient-rights-billing"] },
    placeholder: "One commitment per line, e.g.\nReceive an itemised bill explaining all charges.",
  },
  {
    key: "businessContent.patientRights.grievance",
    label: "Grievance contact",
    kind: "textarea",
    step: "details",
    section: "patient-rights",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    condition: { anyRequiredInfo: ["patientRightsBilling"], anyModule: ["patient-rights-billing"] },
    placeholder: "Name or designation, phone number and email for complaints.",
    help: "Only add contact details you are authorised to publish.",
  },
];

const FIELD_BY_KEY: Record<string, OnboardingFieldDefinition> = Object.fromEntries(
  ONBOARDING_FIELDS.map((field) => [field.key, field]),
);

export function getField(key: string): OnboardingFieldDefinition {
  const field = FIELD_BY_KEY[key];
  if (!field) throw new Error(`Unknown onboarding field "${key}"`);
  return field;
}

/** Evaluates a field's conditional visibility against the active configuration. */
export function isFieldVisible(field: OnboardingFieldDefinition, config: WebsiteConfiguration): boolean {
  if (!field.businessTypes.includes(config.businessType)) return false;
  const condition = field.condition;
  if (!condition) return true;
  if (condition.states && !condition.states.includes(config.state)) return false;
  if (condition.anyModule && !condition.anyModule.some((id) => config.modules.includes(id))) return false;
  if (
    condition.anyRequiredInfo &&
    !condition.anyRequiredInfo.some((id) => config.requiredInfoFields.includes(id))
  ) {
    return false;
  }
  return true;
}

export function getFieldForConfig(key: string, config: WebsiteConfiguration): OnboardingFieldDefinition | undefined {
  const field = FIELD_BY_KEY[key];
  if (!field || !isFieldVisible(field, config)) return undefined;
  return field;
}
