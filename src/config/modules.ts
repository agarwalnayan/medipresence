import type {
  BusinessTypeId,
  InfoFieldDefinition,
  ModuleDefinition,
  ModuleId,
  OptionalModuleDefinition,
} from "./types";

/**
 * Reusable module catalogue.
 *
 * A module is idempotent: it is defined once here and switched on or off per
 * website configuration. Each module only belongs to the business types it
 * actually makes sense for, so a clinic can never receive a test catalogue.
 */
export const MODULE_DEFINITIONS: Record<ModuleId, ModuleDefinition> = {
  // ---------------------------------------------------------------- shared
  home: {
    id: "home",
    label: "Home",
    description: "Main landing page with an overview of the business and its key information.",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    kind: "section",
    group: "core",
  },
  about: {
    id: "about",
    label: "About & Contact",
    description: "Business story, opening hours, address, phone and email.",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    kind: "section",
    group: "core",
  },
  contact: {
    id: "contact",
    label: "Contact details",
    description: "Address, phone, email and opening hours block.",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
    kind: "section",
    group: "core",
  },

  // -------------------------------------------------------------- pharmacy
  catalogue: {
    id: "catalogue",
    label: "Product catalogue",
    description: "Searchable medicine and health-product catalogue with stock status and enquiry-only product pages.",
    businessTypes: ["pharmacy"],
    kind: "page",
    group: "commercial",
  },
  "product-info": {
    id: "product-info",
    label: "Product information",
    description: "Product detail pages with pack size, composition note, prescription flag and availability.",
    businessTypes: ["pharmacy"],
    kind: "feature",
    group: "commercial",
  },
  "prescription-info": {
    id: "prescription-info",
    label: "Prescription information",
    description: "Explains how prescription-only medicines are handled in store. No upload, transmission or storage of prescriptions.",
    businessTypes: ["pharmacy"],
    kind: "page",
    group: "commercial",
  },
  "stock-visibility": {
    id: "stock-visibility",
    label: "Stock availability",
    description: "Shows which products are currently in stock at the store.",
    businessTypes: ["pharmacy"],
    kind: "page",
    group: "commercial",
  },
  "weekly-stock": {
    id: "weekly-stock",
    label: "Weekly stock details",
    description: "Week-wise stock statement listing products and availability, with the date it was last refreshed.",
    businessTypes: ["pharmacy"],
    kind: "page",
    group: "legal-transparency",
  },
  "licence-details": {
    id: "licence-details",
    label: "Drug licence details",
    description: "Pharmacy name, drug licence number, licence holder name and licensed premises address.",
    businessTypes: ["pharmacy"],
    kind: "page",
    group: "legal-transparency",
  },
  "pharmacist-details": {
    id: "pharmacist-details",
    label: "Appointed pharmacist details",
    description: "Name, registration number and photograph of the appointed pharmacist.",
    businessTypes: ["pharmacy"],
    kind: "page",
    group: "legal-transparency",
  },
  "website-updates": {
    id: "website-updates",
    label: "Website update notice",
    description: "Visible 'last updated' date and the regular refresh schedule for stock and business details.",
    businessTypes: ["pharmacy"],
    kind: "feature",
    group: "legal-transparency",
  },

  // ---------------------------------------------------------------- clinic
  "doctor-profiles": {
    id: "doctor-profiles",
    label: "Doctor profiles",
    description: "Cards for each doctor with role, qualifications and specialities.",
    businessTypes: ["clinic"],
    kind: "section",
    group: "commercial",
  },
  "qualifications-registrations": {
    id: "qualifications-registrations",
    label: "Qualifications & registration",
    description: "Table of practitioners with qualification, registration number and registering council.",
    businessTypes: ["clinic"],
    kind: "section",
    group: "legal-transparency",
  },
  specialities: {
    id: "specialities",
    label: "Specialities & services",
    description: "List of specialities and services offered by the clinic.",
    businessTypes: ["clinic"],
    kind: "section",
    group: "commercial",
  },
  "consultation-info": {
    id: "consultation-info",
    label: "Consultation information",
    description: "Consultation timings, fees, what to bring and how appointments work.",
    businessTypes: ["clinic"],
    kind: "section",
    group: "commercial",
  },
  "appointment-enquiry": {
    id: "appointment-enquiry",
    label: "Appointment enquiry",
    description: "Frontend-only appointment enquiry form. Nothing is transmitted or stored.",
    businessTypes: ["clinic"],
    kind: "section",
    group: "commercial",
  },

  // ------------------------------------------------------------ laboratory
  "test-catalogue": {
    id: "test-catalogue",
    label: "Test catalogue & descriptions",
    description: "Searchable test list with descriptions, sample type and report time.",
    businessTypes: ["laboratory"],
    kind: "section",
    group: "commercial",
  },
  packages: {
    id: "packages",
    label: "Health packages",
    description: "Bundled check-up packages with included tests and package rates.",
    businessTypes: ["laboratory"],
    kind: "section",
    group: "commercial",
  },
  "sample-collection": {
    id: "sample-collection",
    label: "Sample collection",
    description: "How and where samples are collected, collection timings and report delivery.",
    businessTypes: ["laboratory"],
    kind: "section",
    group: "commercial",
  },
  "test-preparation": {
    id: "test-preparation",
    label: "Test preparation",
    description: "Fasting, timing and other instructions patients should follow before a test.",
    businessTypes: ["laboratory"],
    kind: "section",
    group: "commercial",
  },
  "investigation-rates": {
    id: "investigation-rates",
    label: "Investigation rates",
    description: "List of tests and packages with sample rates.",
    businessTypes: ["laboratory"],
    kind: "section",
    group: "legal-transparency",
  },

  // ------------------------------------------------------------ diagnostic
  "imaging-services": {
    id: "imaging-services",
    label: "Imaging & diagnostic services",
    description: "Scans and diagnostic procedures offered, with a short description of each.",
    businessTypes: ["diagnostic"],
    kind: "section",
    group: "commercial",
  },
  "scan-info": {
    id: "scan-info",
    label: "Scan & procedure information",
    description: "What each scan involves, approximate duration and when reports are ready.",
    businessTypes: ["diagnostic"],
    kind: "section",
    group: "commercial",
  },
  "preparation-instructions": {
    id: "preparation-instructions",
    label: "Preparation instructions",
    description: "Per-scan instructions such as fasting, clothing, documents and medication advice.",
    businessTypes: ["diagnostic"],
    kind: "section",
    group: "commercial",
  },
  "service-rates": {
    id: "service-rates",
    label: "Service rates",
    description: "List of services and consultations with sample rates.",
    businessTypes: ["clinic", "diagnostic"],
    kind: "section",
    group: "legal-transparency",
  },
  "centre-details": {
    id: "centre-details",
    label: "Centre details & credentials",
    description: "Centre information, equipment list and sample credential placeholders.",
    businessTypes: ["diagnostic"],
    kind: "section",
    group: "legal-transparency",
  },

  // ------------------------------------- clinical-establishment transparency
  "registration-details": {
    id: "registration-details",
    label: "Registration details",
    description: "Clinical establishment registration details with a sample-data note.",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    kind: "section",
    group: "legal-transparency",
  },
  "practitioner-details": {
    id: "practitioner-details",
    label: "Practitioner & credentials",
    description: "Names, qualifications and registration numbers of the practitioners associated with the establishment.",
    businessTypes: ["laboratory", "diagnostic"],
    kind: "section",
    group: "legal-transparency",
  },
  "patient-rights-billing": {
    id: "patient-rights-billing",
    label: "Patient rights & billing",
    description: "Patient rights, billing transparency and grievance contact information.",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
    kind: "section",
    group: "legal-transparency",
  },
};

/** Optional / commercial add-ons. None of these are legal requirements. */
export const OPTIONAL_MODULES: Record<string, OptionalModuleDefinition> = {
  "whatsapp-enquiry": {
    id: "whatsapp-enquiry",
    label: "WhatsApp enquiry button",
    description: "Lets visitors start a WhatsApp chat with the business (simulated in this demo).",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  directions: {
    id: "directions",
    label: "Directions & landmark",
    description: "Landmark-based directions and a map pin once the owner supplies a verified location.",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  "health-tips": {
    id: "health-tips",
    label: "Health tips & articles",
    description: "Short, pharmacist- or doctor-reviewed awareness articles.",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  "home-collection": {
    id: "home-collection",
    label: "Home sample collection request",
    description: "Enquiry-only form for home collection (no patient data stored in this MVP).",
    businessTypes: ["laboratory", "diagnostic"],
  },
  "doctor-referral-desk": {
    id: "doctor-referral-desk",
    label: "Referring doctor desk",
    description: "A dedicated contact channel for referring clinicians.",
    businessTypes: ["laboratory", "diagnostic"],
  },
  "service-rates": {
    id: "service-rates",
    label: "Service rate list",
    description: "Publish common consultation and procedure rates (optional for Uttar Pradesh clinics).",
    businessTypes: ["clinic"],
  },
  "stock-pricing-disclosures": {
    id: "stock-pricing-disclosures",
    label: "PTR / PTC, manufacturer, brand & generic price disclosure",
    description:
      "Only for hospital-based / inpatient pharmacy situations where this specific UPFSDA disclosure applies. Not enabled for standalone retail pharmacy demonstrations.",
    businessTypes: ["pharmacy"],
  },
};

/**
 * Business information an owner needs to gather. Required fields per
 * configuration are selected by ID in `websiteConfigurations.ts`.
 */
export const INFO_FIELDS: Record<string, InfoFieldDefinition> = {
  businessName: {
    id: "businessName",
    label: "Business name",
    example: "e.g. Curewell Pharmacy",
    rationale: "commercial",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  address: {
    id: "address",
    label: "Full address",
    example: "Shop / building, street, locality, city, PIN code",
    rationale: "commercial",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  phone: {
    id: "phone",
    label: "Phone number",
    example: "+91 XXXXX XXXXX",
    rationale: "commercial",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  email: {
    id: "email",
    label: "Email address",
    example: "hello@yourbusiness.example",
    rationale: "commercial",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  openingHours: {
    id: "openingHours",
    label: "Opening hours",
    example: "Mon–Sat 9:00 AM – 9:00 PM, Sun 10:00 AM – 2:00 PM",
    rationale: "commercial",
    businessTypes: ["pharmacy", "clinic", "laboratory", "diagnostic"],
  },
  licenceNumber: {
    id: "licenceNumber",
    label: "Drug licence number",
    example: "As printed on your retail sale drug licence",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  licenceHolderName: {
    id: "licenceHolderName",
    label: "Licence holder name",
    example: "Name as printed on the drug licence",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  licensedPremisesAddress: {
    id: "licensedPremisesAddress",
    label: "Licensed premises address",
    example: "Address exactly as on the drug licence",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  pharmacistName: {
    id: "pharmacistName",
    label: "Appointed pharmacist name",
    example: "Name of the registered pharmacist appointed for the premises",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  pharmacistRegistrationNumber: {
    id: "pharmacistRegistrationNumber",
    label: "Pharmacist registration number",
    example: "State Pharmacy Council registration number",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  pharmacistPhoto: {
    id: "pharmacistPhoto",
    label: "Pharmacist photograph",
    example: "Recent passport-style photograph of the appointed pharmacist",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  weeklyStockData: {
    id: "weeklyStockData",
    label: "Weekly stock statement",
    example: "Product, pack, availability and the week it was last updated",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  updateSchedule: {
    id: "updateSchedule",
    label: "Who updates the website, and how often",
    example: "e.g. Every Monday morning, by the store's pharmacist",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  websiteUrlForPremises: {
    id: "websiteUrlForPremises",
    label: "Website URL / QR code for display at the premises",
    example: "Final website link and a printed QR code for the counter",
    rationale: "legal",
    businessTypes: ["pharmacy"],
  },
  registrationNumber: {
    id: "registrationNumber",
    label: "Clinical establishment registration number",
    example: "Registration number issued by the competent authority",
    rationale: "legal",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
  },
  registrationAuthority: {
    id: "registrationAuthority",
    label: "Registering authority & validity",
    example: "Authority name, registration date and valid-until date",
    rationale: "legal",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
  },
  practitionerDetails: {
    id: "practitionerDetails",
    label: "Practitioner names, qualifications & registration numbers",
    example: "Name, degree, council registration number, role",
    rationale: "legal",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
  },
  rateList: {
    id: "rateList",
    label: "Service / investigation rate list",
    example: "Service or test name, rate, and any notes on inclusions",
    rationale: "legal",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
  },
  patientRightsBilling: {
    id: "patientRightsBilling",
    label: "Patient rights & billing information",
    example: "Rights charter, estimate-before-treatment practice, bill composition, grievance contact",
    rationale: "legal",
    businessTypes: ["clinic", "laboratory", "diagnostic"],
  },
  doctorProfiles: {
    id: "doctorProfiles",
    label: "Doctor profiles",
    example: "Name, speciality, qualifications, languages spoken",
    rationale: "commercial",
    businessTypes: ["clinic"],
  },
  services: {
    id: "services",
    label: "Services offered",
    example: "Service name and a one-line description",
    rationale: "commercial",
    businessTypes: ["clinic", "diagnostic"],
  },
  testCatalogue: {
    id: "testCatalogue",
    label: "Test catalogue",
    example: "Test name, description, sample type, report time, rate",
    rationale: "commercial",
    businessTypes: ["laboratory"],
  },
  packages: {
    id: "packages",
    label: "Health packages",
    example: "Package name, included tests, package rate",
    rationale: "commercial",
    businessTypes: ["laboratory"],
  },
  preparationInstructions: {
    id: "preparationInstructions",
    label: "Preparation instructions",
    example: "Fasting hours, documents to carry, medication advice",
    rationale: "commercial",
    businessTypes: ["laboratory", "diagnostic"],
  },
};

export const MODULE_IDS = Object.keys(MODULE_DEFINITIONS) as ModuleId[];

export function moduleBelongsTo(id: ModuleId, businessType: BusinessTypeId): boolean {
  return MODULE_DEFINITIONS[id].businessTypes.includes(businessType);
}
