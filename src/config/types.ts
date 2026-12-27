/**
 * MediPresence — shared configuration types.
 *
 * Everything that changes between a state / business-type combination lives in
 * `src/config`. Presentation components read these objects; they should not
 * hard-code state or business-type specific rules.
 */

export type StateCode = "UP" | "MH";

export type BusinessTypeId = "pharmacy" | "clinic" | "laboratory" | "diagnostic";

export type TemplateId = BusinessTypeId;

export type ModuleId =
  // Shared
  | "home"
  | "about"
  | "contact"
  // Pharmacy
  | "catalogue"
  | "product-info"
  | "prescription-info"
  | "stock-visibility"
  | "weekly-stock"
  | "licence-details"
  | "pharmacist-details"
  | "website-updates"
  // Clinic
  | "doctor-profiles"
  | "qualifications-registrations"
  | "specialities"
  | "consultation-info"
  | "appointment-enquiry"
  // Pathology lab
  | "test-catalogue"
  | "packages"
  | "sample-collection"
  | "test-preparation"
  | "investigation-rates"
  // Diagnostic centre
  | "imaging-services"
  | "scan-info"
  | "preparation-instructions"
  | "service-rates"
  | "centre-details"
  // Clinical-establishment transparency modules (clinic / lab / diagnostic)
  | "registration-details"
  | "practitioner-details"
  | "patient-rights-billing";

export interface StateDefinition {
  code: StateCode;
  /** URL slug used in `/build/:slug` and `/demo/:slug/...` */
  slug: string;
  name: string;
  shortName: string;
  /** Plain-language summary for the state selection card. */
  description: string;
  /** One-line note explaining what is state-specific in the demo. */
  highlight: string;
  sampleCity: string;
}

export interface BusinessTypeDefinition {
  id: BusinessTypeId;
  /** URL segment used in `/build/:state/:businessType` and `/demo/:state/:businessType` */
  slug: BusinessTypeId;
  name: string;
  /** Plain-language one-liner shown in the selector, e.g. "Retail medical store". */
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Module used for the primary call-to-action on the demo hero. */
  heroCtaLabel: string;
}

export interface ModuleDefinition {
  id: ModuleId;
  label: string;
  description: string;
  businessTypes: BusinessTypeId[];
  /**
   * page    → dedicated route inside the demo website (pharmacy)
   * section → rendered as an on-page section (clinic / lab / diagnostic)
   * feature → supporting capability rendered inside another module
   */
  kind: "page" | "section" | "feature";
  /** Suggested owner-facing category shown in the website plan. */
  group: "core" | "commercial" | "legal-transparency";
}

export type RequirementStatus =
  | "legally-required"
  | "conditionally-required"
  | "recommended"
  | "optional"
  | "pending-verification";

export type VerificationStatus = "verified" | "pending-verification";

/**
 * `website`   → the information has to appear on the website
 * `premises`  → an offline obligation (e.g. displaying something at the shop)
 * `operations`→ an ongoing operating practice (e.g. keeping content current)
 */
export type RequirementAudience = "website" | "premises" | "operations";

export interface RequirementItem {
  id: string;
  title: string;
  /** Plain-language explanation for a non-technical owner. */
  detail: string;
  status: RequirementStatus;
  audience: RequirementAudience;
  /**
   * Module that surfaces this item on the website, when applicable. May also
   * name an optional add-on (e.g. "stock-pricing-disclosures") that is not
   * enabled in the standalone retail demo.
   */
  websiteModule?: ModuleId | "stock-pricing-disclosures";
  /** Source / reference (Act, Rules, circular, scheme). */
  source?: string;
  /** Relevant provision, section, rule or circular reference. */
  provision?: string;
  /** Conditions that decide whether the item applies. */
  applicability?: string;
  /** Effective / commencement status of the instrument. */
  effectiveStatus?: string;
  /** ISO date (YYYY-MM-DD) of the last verification attempt. */
  lastVerified?: string;
  verification?: VerificationStatus;
  verificationNote?: string;
}

export interface OptionalModuleDefinition {
  id: string;
  label: string;
  description: string;
  businessTypes: BusinessTypeId[];
}

export interface InfoFieldDefinition {
  id: string;
  label: string;
  /** Example or placeholder text an owner could copy. */
  example: string;
  rationale: "legal" | "commercial";
  businessTypes: BusinessTypeId[];
}

export interface WebsiteConfiguration {
  /** Stable key, e.g. "UP:pharmacy". */
  key: string;
  state: StateCode;
  businessType: BusinessTypeId;
  /** Template / layout family selected for this combination. */
  template: TemplateId;
  layout: TemplateId;
  /** Canonical preview path, e.g. "/demo/up/pharmacy". */
  path: string;
  /** Enabled modules, in the order they should be presented. */
  modules: ModuleId[];
  /** IDs of INFO_FIELDS the owner must supply for this combination. */
  requiredInfoFields: string[];
  /** IDs of OPTIONAL_MODULES that suit this combination. */
  recommendedOptionalModules: string[];
  /** IDs of requirements whose information is published on the website. */
  disclosures: string[];
  /** Full resolved requirements list (all statuses) for this combination. */
  requirements: RequirementItem[];
  /** How often the website content is expected to be refreshed. */
  updatePolicy: string;
  /** Demo business record used for this combination. */
  demoBusinessId: string;
}

export interface NavItem {
  label: string;
  /** Router path for page modules, or an in-page anchor id for section modules. */
  to: string;
  moduleId: ModuleId;
}
