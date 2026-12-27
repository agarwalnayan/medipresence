import type { ModuleId, RequirementItem } from "../types";
import {
  DESK_VERIFIED_NOTE,
  PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  withVerification,
} from "./verification";

/**
 * Uttar Pradesh requirements.
 *
 * UPFSDA pharmacy website directive dated 1 October 2026
 * ------------------------------------------------------
 * The exact circular text was not independently retrievable during the desk
 * review, so every item attributed to this directive — including the PTR / PTC
 * price disclosure — has the overall status `pending-verification`. The source
 * reference, provision, applicability and explanation are preserved, but the
 * plan never presents an item as confirmed "Legally required" law until the
 * published circular has been obtained and checked. Only then should an item's
 * status be changed to `legally-required` (or `conditionally-required`).
 *
 * The PTR / PTC, manufacturer, brand and generic-price disclosure remains
 * CONDITIONAL in scope: as briefed, it applies only to the hospital-based /
 * inpatient pharmacy situations covered by that specific disclosure and is not
 * a general retail-pharmacy obligation. It is deliberately not enabled for the
 * standalone retail pharmacy demonstration.
 */

const UPFSDA_SOURCE =
  "Uttar Pradesh Food Safety and Drug Administration (UPFSDA) — pharmacy website directive dated 1 October 2026";
const UPFSDA_EFFECTIVE =
  "Directive dated 1 October 2026. Enforcement mechanics and compliance deadline pending verification against the published circular; nothing in this demo asserts that enforcement has begun.";
const UPFSDA_NOTE =
  "Classified as pending legal verification — this item is not presented as a confirmed legal requirement until the published circular is obtained and checked. Directive date and disclosure list are taken from the project brief. " +
  PRIMARY_SOURCE_UNAVAILABLE_NOTE;

type UpfsdaItemInput = {
  id: string;
  title: string;
  detail: string;
  audience: RequirementItem["audience"];
  websiteModule?: ModuleId;
  provision: string;
};

function upfsdaPending(input: UpfsdaItemInput): RequirementItem {
  return withVerification({
    ...input,
    // The directive's circular has not been verified, so these items are shown
    // as pending legal verification — never as confirmed legal requirements.
    status: "pending-verification",
    source: UPFSDA_SOURCE,
    provision: input.provision,
    applicability:
      "Retail pharmacies in Uttar Pradesh that operate a website. Confirm the circular's exact scope and any thresholds.",
    effectiveStatus: UPFSDA_EFFECTIVE,
    verification: "pending-verification",
    verificationNote: UPFSDA_NOTE,
  });
}

// ---------------------------------------------------------------------------
// Uttar Pradesh — Pharmacy
// ---------------------------------------------------------------------------
export const UP_PHARMACY_REQUIREMENTS: RequirementItem[] = [
  upfsdaPending({
    id: "up-pharmacy-name",
    title: "Pharmacy name on the website",
    detail: "The pharmacy's registered name should be clearly shown on the website.",
    audience: "website",
    websiteModule: "home",
    provision: "Public disclosure — pharmacy name",
  }),
  upfsdaPending({
    id: "up-drug-licence-number",
    title: "Drug licence number",
    detail: "Display the retail drug licence number issued for the premises.",
    audience: "website",
    websiteModule: "licence-details",
    provision: "Public disclosure — drug licence number",
  }),
  upfsdaPending({
    id: "up-licence-holder-name",
    title: "Licence holder name",
    detail: "Display the name of the person or entity holding the drug licence.",
    audience: "website",
    websiteModule: "licence-details",
    provision: "Public disclosure — licence holder name",
  }),
  upfsdaPending({
    id: "up-licensed-premises-address",
    title: "Licensed premises address",
    detail: "Display the full address of the licensed premises, as it appears on the licence.",
    audience: "website",
    websiteModule: "licence-details",
    provision: "Public disclosure — licensed premises address",
  }),
  upfsdaPending({
    id: "up-pharmacist-name",
    title: "Appointed pharmacist name",
    detail: "Display the name of the pharmacist appointed for the licensed premises.",
    audience: "website",
    websiteModule: "pharmacist-details",
    provision: "Public disclosure — appointed pharmacist name",
  }),
  upfsdaPending({
    id: "up-pharmacist-registration-number",
    title: "Pharmacist registration number",
    detail: "Display the appointed pharmacist's State Pharmacy Council registration number.",
    audience: "website",
    websiteModule: "pharmacist-details",
    provision: "Public disclosure — pharmacist registration number",
  }),
  upfsdaPending({
    id: "up-pharmacist-photo",
    title: "Pharmacist photograph",
    detail:
      "Display a photograph of the appointed pharmacist. The demo shows a clearly labelled sample photo placeholder, not a real person.",
    audience: "website",
    websiteModule: "pharmacist-details",
    provision: "Public disclosure — photograph of the appointed pharmacist",
  }),
  upfsdaPending({
    id: "up-weekly-stock",
    title: "Weekly stock details",
    detail:
      "Publish a week-wise statement of stock availability so visitors can see which products are available and when the list was last refreshed.",
    audience: "website",
    websiteModule: "weekly-stock",
    provision: "Public disclosure — weekly stock details",
  }),
  upfsdaPending({
    id: "up-regular-updates",
    title: "Regular website updates",
    detail:
      "Stock details and business information must be kept current. Decide who refreshes the website and how often (at least weekly for stock), and show the last-updated date.",
    audience: "operations",
    websiteModule: "website-updates",
    provision: "Ongoing obligation — regular updating of website information",
  }),
  upfsdaPending({
    id: "up-url-qr-at-premises",
    title: "Website URL / QR code visible at the premises",
    detail:
      "Display the website address (and a scannable QR code) at the licensed premises, for example on the counter or licence board. This is an offline obligation and is not a website module.",
    audience: "premises",
    provision: "Premises display — website URL / QR code",
  }),
  withVerification({
    id: "up-ptr-ptc-disclosure",
    title: "PTR / PTC, manufacturer, brand & generic price disclosure",
    detail:
      "A price disclosure covering PTR/PTC and manufacturer, brand and generic details. As briefed, it is required only in the hospital-based / inpatient pharmacy situations to which this specific disclosure applies; that conditional scope is preserved, but the item stays pending legal verification because the directive's circular has not been checked. It is not a general retail-pharmacy obligation and is not switched on in the standalone retail demo.",
    status: "pending-verification",
    audience: "website",
    websiteModule: "stock-pricing-disclosures",
    source: UPFSDA_SOURCE,
    provision:
      "Proposed conditional public disclosure — PTR/PTC, manufacturer, brand and generic price details (specific applicability to be confirmed)",
    applicability:
      "Only hospital-based / inpatient pharmacy situations covered by this disclosure as notified. Does NOT apply indiscriminately to every retail pharmacy. Verify with the circular whether your store falls within its scope.",
    effectiveStatus: UPFSDA_EFFECTIVE,
    verification: "pending-verification",
    verificationNote: UPFSDA_NOTE,
  }),
  withVerification({
    id: "up-rec-product-information",
    title: "Product information & prescription guidance",
    detail:
      "Describe products plainly and explain how prescription-only medicines are handled in store. Useful for customers; not a legal requirement.",
    status: "recommended",
    audience: "website",
    websiteModule: "catalogue",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Retail pharmacy websites",
  }),
  withVerification({
    id: "up-rec-pharmacist-contact",
    title: "Contact details & store hours",
    detail: "Keep phone number, opening hours and address easy to find so customers can reach the store.",
    status: "recommended",
    audience: "website",
    websiteModule: "contact",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Retail pharmacy websites",
  }),
  withVerification({
    id: "up-opt-whatsapp-enquiry",
    title: "WhatsApp enquiry button",
    detail: "Adds a chat shortcut for product availability questions.",
    status: "optional",
    audience: "website",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "All pharmacy websites",
  }),
  withVerification({
    id: "up-opt-health-tips",
    title: "Health tips & articles",
    detail: "Short, pharmacist-reviewed awareness content.",
    status: "optional",
    audience: "website",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "All pharmacy websites",
  }),
  withVerification({
    id: "up-pending-other-website-obligations",
    title: "Any further UP pharmacy website obligations",
    detail:
      "If UPFSDA or the UP Drugs Control administration issues additional website disclosure requirements beyond the items listed here, they should be added after verification.",
    status: "pending-verification",
    audience: "website",
    source: "UPFSDA / Uttar Pradesh Drugs Control notifications",
    provision: "Not identified in this desk review",
    applicability: "Pharmacies in Uttar Pradesh with a website",
    effectiveStatus: "Unknown — verify against future notifications",
    verification: "pending-verification",
    verificationNote: PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  }),
];

// ---------------------------------------------------------------------------
// Uttar Pradesh — Clinic
// ---------------------------------------------------------------------------
export const UP_CLINIC_REQUIREMENTS: RequirementItem[] = [
  withVerification({
    id: "up-clinic-pending-state-rules",
    title: "Uttar Pradesh-specific clinic website disclosures",
    detail:
      "No Uttar Pradesh-specific website disclosure rule for clinics was verified during this review. This item stays pending until the state clinical-establishment rules or notifications have been checked.",
    status: "pending-verification",
    audience: "website",
    source:
      "Uttar Pradesh clinical establishment rules and notifications; Clinical Establishments (Registration and Regulation) Act, 2010 (where adopted)",
    provision: "Not verified in this desk review",
    applicability: "Clinics in Uttar Pradesh",
    effectiveStatus: "Unknown — verify with the district registering authority",
    verification: "pending-verification",
    verificationNote: PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  }),
  withVerification({
    id: "up-clinic-telemedicine",
    title: "Telemedicine Practice Guidelines (if online consultation is offered)",
    detail:
      "If the clinic offers online consultation, teleconsultation should follow the Telemedicine Practice Guidelines — registered practitioner, patient consent, appropriate records and clear online consultation terms.",
    status: "conditionally-required",
    audience: "operations",
    websiteModule: "consultation-info",
    source:
      "Telemedicine Practice Guidelines, 2020 (Board of Governors in supersession of the Medical Council of India), appended to the Indian Medical Council (Professional Conduct, Etiquette and Ethics) Regulations, 2002",
    provision: "Telemedicine Practice Guidelines, 2020 — eligibility, consent, records and fees",
    applicability: "Only where the clinic provides consultation through telemedicine / online modes",
    effectiveStatus: "In force since 25 March 2020",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  }),
  withVerification({
    id: "up-clinic-rec-credentials",
    title: "Publish doctor qualifications & registration numbers",
    detail:
      "Doctor names, qualifications and council registration numbers help patients choose with confidence. Recommended commercially; not a verified legal requirement in UP.",
    status: "recommended",
    audience: "website",
    websiteModule: "doctor-profiles",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Clinic websites",
  }),
  withVerification({
    id: "up-clinic-rec-consultation-info",
    title: "Consultation timings, fees & appointment process",
    detail: "Explain consultation hours, the fee for a first visit and how to book.",
    status: "recommended",
    audience: "website",
    websiteModule: "consultation-info",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Clinic websites",
  }),
  withVerification({
    id: "up-clinic-opt-rates",
    title: "Service rate list",
    detail: "A public list of common consultation and procedure rates.",
    status: "optional",
    audience: "website",
    websiteModule: "service-rates",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Clinic websites",
  }),
  withVerification({
    id: "up-clinic-opt-whatsapp",
    title: "WhatsApp enquiry button",
    detail: "Lets patients start a chat for appointment questions.",
    status: "optional",
    audience: "website",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Clinic websites",
  }),
];

// ---------------------------------------------------------------------------
// Uttar Pradesh — Pathology Lab
// ---------------------------------------------------------------------------
export const UP_LABORATORY_REQUIREMENTS: RequirementItem[] = [
  withVerification({
    id: "up-lab-pending-state-rules",
    title: "Uttar Pradesh-specific pathology lab website disclosures",
    detail:
      "No Uttar Pradesh-specific website disclosure rule for pathology labs was verified during this review. This item stays pending until the state clinical-establishment and drugs-control notifications have been checked.",
    status: "pending-verification",
    audience: "website",
    source:
      "Uttar Pradesh clinical establishment rules and notifications; Drugs and Cosmetics Rules, 1945 (where applicable)",
    provision: "Not verified in this desk review",
    applicability: "Pathology laboratories in Uttar Pradesh",
    effectiveStatus: "Unknown — verify with the district registering authority",
    verification: "pending-verification",
    verificationNote: PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  }),
  withVerification({
    id: "up-lab-pcpndt",
    title: "PCPNDT Act obligations (if prenatal diagnostics or ultrasound are offered)",
    detail:
      "Laboratories offering prenatal diagnostic procedures or ultrasonography must hold PCPNDT registration and follow its display and record-keeping obligations. These are premises and operating duties, not website content.",
    status: "conditionally-required",
    audience: "premises",
    source:
      "Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act, 1994 and Rules, 1996",
    provision:
      "Registration of diagnostic/genetic facilities, mandatory display of statutory declarations and record-keeping obligations",
    applicability:
      "Only where the laboratory offers prenatal diagnostic procedures or ultrasonography",
    effectiveStatus: "In force",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  }),
  withVerification({
    id: "up-lab-rec-rates",
    title: "Publish investigation rates",
    detail: "A clear test-wise rate list reduces phone enquiries and builds trust.",
    status: "recommended",
    audience: "website",
    websiteModule: "investigation-rates",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Pathology lab websites",
  }),
  withVerification({
    id: "up-lab-rec-preparation",
    title: "Test preparation instructions",
    detail: "Tell patients about fasting, sample timing and documents before they visit.",
    status: "recommended",
    audience: "website",
    websiteModule: "test-preparation",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Pathology lab websites",
  }),
  withVerification({
    id: "up-lab-rec-practitioner-details",
    title: "Pathologist & practitioner credentials",
    detail: "Names, qualifications and registration numbers of the pathologist and other staff.",
    status: "recommended",
    audience: "website",
    websiteModule: "practitioner-details",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Pathology lab websites",
  }),
  withVerification({
    id: "up-lab-opt-home-collection",
    title: "Home sample collection request",
    detail: "An enquiry-only form for home collection requests.",
    status: "optional",
    audience: "website",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Pathology lab websites",
  }),
];

// ---------------------------------------------------------------------------
// Uttar Pradesh — Diagnostic Centre
// ---------------------------------------------------------------------------
export const UP_DIAGNOSTIC_REQUIREMENTS: RequirementItem[] = [
  withVerification({
    id: "up-diagnostic-pending-state-rules",
    title: "Uttar Pradesh-specific diagnostic centre website disclosures",
    detail:
      "No Uttar Pradesh-specific website disclosure rule for diagnostic centres was verified during this review. This item stays pending until the relevant state notifications have been checked.",
    status: "pending-verification",
    audience: "website",
    source:
      "Uttar Pradesh clinical establishment rules and notifications; other state licensing notifications",
    provision: "Not verified in this desk review",
    applicability: "Diagnostic centres in Uttar Pradesh",
    effectiveStatus: "Unknown — verify with the district registering authority",
    verification: "pending-verification",
    verificationNote: PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  }),
  withVerification({
    id: "up-diagnostic-pcpndt",
    title: "PCPNDT Act obligations (if ultrasound or prenatal diagnostics are offered)",
    detail:
      "Centres offering ultrasonography or prenatal diagnostic procedures must hold PCPNDT registration and follow its display and record-keeping obligations. These are premises and operating duties, not website content.",
    status: "conditionally-required",
    audience: "premises",
    source:
      "Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act, 1994 and Rules, 1996",
    provision:
      "Registration of diagnostic facilities, mandatory display of statutory declarations and record-keeping obligations",
    applicability:
      "Only where the centre offers ultrasonography or prenatal diagnostic procedures",
    effectiveStatus: "In force",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  }),
  withVerification({
    id: "up-diagnostic-aerb",
    title: "Radiological equipment registration (if X-ray / CT or other radiation equipment is operated)",
    detail:
      "Facilities operating radiation-emitting diagnostic equipment must hold the required Atomic Energy Regulatory Board registration for those installations. This is an operating licence, not website content.",
    status: "conditionally-required",
    audience: "operations",
    source:
      "Atomic Energy Act, 1962; Atomic Energy (Radiation Protection) Rules, 2004; AERB registration for diagnostic radiology facilities",
    provision: "Registration / licence for diagnostic X-ray installations (e-LORA)",
    applicability:
      "Only where the centre operates X-ray, CT, mammography or other radiation-emitting equipment",
    effectiveStatus: "In force",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  }),
  withVerification({
    id: "up-diagnostic-rec-rates",
    title: "Publish service rates",
    detail: "A scan-wise rate list helps patients and referring doctors plan ahead.",
    status: "recommended",
    audience: "website",
    websiteModule: "service-rates",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Diagnostic centre websites",
  }),
  withVerification({
    id: "up-diagnostic-rec-preparation",
    title: "Scan preparation instructions",
    detail: "Fasting, clothing, documents and medication guidance for each scan.",
    status: "recommended",
    audience: "website",
    websiteModule: "preparation-instructions",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Diagnostic centre websites",
  }),
  withVerification({
    id: "up-diagnostic-rec-credentials",
    title: "Centre credentials & practitioner details",
    detail: "Radiologist and technologist credentials and accreditation details, once verified by the centre.",
    status: "recommended",
    audience: "website",
    websiteModule: "practitioner-details",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Diagnostic centre websites",
  }),
  withVerification({
    id: "up-diagnostic-opt-referral",
    title: "Referring doctor desk",
    detail: "A dedicated contact channel for referring clinicians.",
    status: "optional",
    audience: "website",
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: "Diagnostic centre websites",
  }),
];
