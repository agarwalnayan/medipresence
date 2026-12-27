import type { BusinessTypeId, ModuleId, RequirementItem } from "../types";
import {
  DESK_VERIFIED_NOTE,
  PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  withVerification,
} from "./verification";

/**
 * Maharashtra requirements.
 *
 * Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026
 * ---------------------------------------------------------------------------
 * The Bill has passed both Houses. Assent and commencement were NOT verified
 * during this desk review, so every proposed item is classified as
 * `pending-verification` — it is shown in the demo plan as "proposed, awaiting
 * verification" and never presented as operative law.
 *
 * Scope guardrails applied here:
 *  - The Bill's checklist is attached only to clinic, pathology lab and
 *    diagnostic centre configurations. A standalone retail chemist is NOT
 *    treated as a clinical establishment.
 *  - The "website publication" item applies only where the establishment
 *    already has a website; it is not described as a duty to create one.
 */

const CE_BILL_SOURCE =
  "Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026";
const CE_BILL_EFFECTIVE =
  "Passed both Houses. Assent and commencement not verified — NOT treated as operative law; shown as a proposed requirement only.";
const CE_BILL_NOTE =
  "Bill clause numbers, assent status and commencement date could not be independently retrieved during this desk review. " +
  PRIMARY_SOURCE_UNAVAILABLE_NOTE;

const MH_FDA_SOURCE =
  "Maharashtra Food and Drug Administration (FDA) / Drugs Control Administration; Drugs and Cosmetics Act, 1940 and Drugs and Cosmetics Rules, 1945";

type CeBillKind = "clinic" | "laboratory" | "diagnostic";

interface CeBillModuleMap {
  practitioner: ModuleId;
  rates: ModuleId;
}

const CE_BILL_MODULES: Record<CeBillKind, CeBillModuleMap> = {
  clinic: { practitioner: "qualifications-registrations", rates: "service-rates" },
  laboratory: { practitioner: "practitioner-details", rates: "investigation-rates" },
  diagnostic: { practitioner: "practitioner-details", rates: "service-rates" },
};

const CE_BILL_LABEL: Record<CeBillKind, string> = {
  clinic: "clinic",
  laboratory: "pathology laboratory",
  diagnostic: "diagnostic centre",
};

function ceBillItem(
  kind: CeBillKind,
  suffix: string,
  input: {
    title: string;
    detail: string;
    provision: string;
    applicability?: string;
    websiteModule?: ModuleId;
  },
): RequirementItem {
  return withVerification({
    id: `mh-${kind}-${suffix}`,
    title: input.title,
    detail: input.detail,
    status: "pending-verification",
    audience: "website",
    websiteModule: input.websiteModule,
    source: CE_BILL_SOURCE,
    provision: input.provision,
    applicability:
      input.applicability ??
      `Clinical establishments in Maharashtra operating a website, if the Bill is brought into force in its current form. This demo applies it to a sample ${CE_BILL_LABEL[kind]}.`,
    effectiveStatus: CE_BILL_EFFECTIVE,
    verification: "pending-verification",
    verificationNote: CE_BILL_NOTE,
  });
}

/** The five proposed website-information items from the Bill, tailored per business type. */
function ceBillItems(kind: CeBillKind): RequirementItem[] {
  const modules = CE_BILL_MODULES[kind];
  return [
    ceBillItem(kind, "registration-details", {
      title: "Registration details of the clinical establishment",
      detail:
        "Proposed: publish the establishment's registration details. Until commencement is verified, show them as sample information only.",
      provision: "Proposed requirement — display of registration details (clause to be confirmed)",
      websiteModule: "registration-details",
    }),
    ceBillItem(kind, "practitioner-details", {
      title: "Practitioner names, qualifications and registration numbers",
      detail:
        "Proposed: list the practitioners associated with the establishment, with their qualifications and council registration numbers.",
      provision:
        "Proposed requirement — practitioner names, qualifications and registration numbers (clause to be confirmed)",
      websiteModule: modules.practitioner,
    }),
    ceBillItem(kind, "rates", {
      title:
        kind === "laboratory"
          ? "Investigation rate list"
          : kind === "clinic"
            ? "Service rate list"
            : "Service / investigation rate list",
      detail:
        "Proposed: publish the rates charged for services or investigations so patients can see them before visiting.",
      provision: "Proposed requirement — service / investigation rate list (clause to be confirmed)",
      websiteModule: modules.rates,
    }),
    ceBillItem(kind, "website-publication", {
      title: "Publishing this information on an existing website",
      detail:
        "Proposed: where the establishment already has a website, the information above should be published on it. This demo does NOT read the Bill as requiring every establishment to create a website; establishments without a website would need to check which alternative display applies.",
      provision:
        "Proposed requirement — publication of information on the establishment's website, where applicable (clause to be confirmed)",
      applicability:
        "Only where the clinical establishment already operates a website. The requirement, as briefed, concerns publishing information on an existing website and is not presented as a duty to create one.",
    }),
    ceBillItem(kind, "patient-rights-billing", {
      title: "Patient rights and billing disclosures",
      detail:
        "Proposed: publish patient rights, billing transparency information and the grievance channel. The demo shows a sample charter that the owner must replace.",
      provision: "Proposed requirement — patient rights and billing disclosures (clause to be confirmed)",
      websiteModule: "patient-rights-billing",
    }),
  ];
}

function existingMaharashtraObligations(kind: CeBillKind): RequirementItem {
  return withVerification({
    id: `mh-${kind}-existing-registration`,
    title: "Existing Maharashtra clinical-establishment registration obligations",
    detail:
      "Maharashtra already regulates clinical establishments under legislation predating the 2026 Bill. Registration and display duties under the law currently in force were not verified in this review and should be checked with the registering authority.",
    status: "pending-verification",
    audience: "premises",
    source:
      "Maharashtra clinical establishments legislation in force prior to the 2026 Bill (including the Clinical Establishments (Registration and Regulation) Act, 2010 where applicable)",
    provision: "Registration and display obligations — to be confirmed",
    applicability: `Clinical establishments in Maharashtra (sample ${CE_BILL_LABEL[kind]} in this demo)`,
    effectiveStatus: "Believed in force to the extent applicable — not verified in this review",
    verification: "pending-verification",
    verificationNote: PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  });
}

function telemedicineItem(kind: CeBillKind): RequirementItem {
  return withVerification({
    id: `mh-${kind}-telemedicine`,
    title: "Telemedicine Practice Guidelines (if online consultation is offered)",
    detail:
      "If the establishment offers online consultation, teleconsultation should follow the Telemedicine Practice Guidelines — registered practitioner, patient consent, appropriate records and clear online consultation terms.",
    status: "conditionally-required",
    audience: "operations",
    websiteModule: "consultation-info",
    source:
      "Telemedicine Practice Guidelines, 2020 (Board of Governors in supersession of the Medical Council of India), appended to the Indian Medical Council (Professional Conduct, Etiquette and Ethics) Regulations, 2002",
    provision: "Telemedicine Practice Guidelines, 2020 — eligibility, consent, records and fees",
    applicability: "Only where the establishment provides consultation through telemedicine / online modes",
    effectiveStatus: "In force since 25 March 2020",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  });
}

function pcpndtItem(kind: "laboratory" | "diagnostic"): RequirementItem {
  return withVerification({
    id: `mh-${kind}-pcpndt`,
    title: "PCPNDT Act obligations (if prenatal diagnostics or ultrasound are offered)",
    detail:
      "Establishments offering prenatal diagnostic procedures or ultrasonography must hold PCPNDT registration and follow its display and record-keeping obligations. These are premises and operating duties, not website content.",
    status: "conditionally-required",
    audience: "premises",
    source:
      "Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act, 1994 and Rules, 1996",
    provision:
      "Registration of diagnostic/genetic facilities, mandatory display of statutory declarations and record-keeping obligations",
    applicability: "Only where the establishment offers prenatal diagnostic procedures or ultrasonography",
    effectiveStatus: "In force",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  });
}

function aerbItem(): RequirementItem {
  return withVerification({
    id: "mh-diagnostic-aerb",
    title: "Radiological equipment registration (if X-ray / CT or other radiation equipment is operated)",
    detail:
      "Facilities operating radiation-emitting diagnostic equipment must hold the required Atomic Energy Regulatory Board registration for those installations. This is an operating licence, not website content.",
    status: "conditionally-required",
    audience: "operations",
    source:
      "Atomic Energy Act, 1962; Atomic Energy (Radiation Protection) Rules, 2004; AERB registration for diagnostic radiology facilities",
    provision: "Registration / licence for diagnostic X-ray installations (e-LORA)",
    applicability: "Only where the centre operates X-ray, CT, mammography or other radiation-emitting equipment",
    effectiveStatus: "In force",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  });
}

function commercialItem(
  id: string,
  title: string,
  detail: string,
  status: "recommended" | "optional",
  businessType: BusinessTypeId,
  websiteModule?: ModuleId,
): RequirementItem {
  return withVerification({
    id,
    title,
    detail,
    status,
    audience: "website",
    websiteModule,
    source: "MediPresence commercial recommendation (not a legal requirement)",
    applicability: `All ${businessType} websites`,
  });
}

// ---------------------------------------------------------------------------
// Maharashtra — Pharmacy (standalone retail chemist)
// ---------------------------------------------------------------------------
export const MH_PHARMACY_REQUIREMENTS: RequirementItem[] = [
  withVerification({
    id: "mh-pharmacy-drug-licence-display",
    title: "Drug licence displayed at the licensed premises",
    detail:
      "The retail drug licence must be displayed at the licensed premises, and sale must happen from those premises only. This is an offline duty; publishing licence details on the website is a recommended extra.",
    status: "legally-required",
    audience: "premises",
    source: MH_FDA_SOURCE,
    provision: "Drugs and Cosmetics Rules, 1945 — Rule 65, conditions of licence (display of licence; sale from licensed premises)",
    applicability: "Retail sale of drugs by a licensed pharmacy in Maharashtra",
    effectiveStatus: "In force (long-standing rules)",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  }),
  withVerification({
    id: "mh-pharmacy-qualified-person",
    title: "Sale in the presence of a registered / qualified person",
    detail:
      "Retail sale must be made under the supervision of a registered pharmacist or other qualified person as required by the conditions of the licence. Website disclosure of the pharmacist's name and registration number is recommended but not a verified website mandate.",
    status: "legally-required",
    audience: "operations",
    source: MH_FDA_SOURCE,
    provision: "Drugs and Cosmetics Rules, 1945 — Rule 65, conditions of licence (qualified person for retail sale, as applicable)",
    applicability: "Retail sale of drugs by a licensed pharmacy in Maharashtra",
    effectiveStatus: "In force (long-standing rules)",
    verification: "verified",
    verificationNote: DESK_VERIFIED_NOTE,
  }),
  withVerification({
    id: "mh-pharmacy-no-specific-website-rule",
    title: "Maharashtra-specific pharmacy website disclosures",
    detail:
      "No Maharashtra-specific website disclosure rule for standalone retail chemists was identified in this desk review. The 2026 Clinical Establishments Bill checklist is NOT applied to a standalone retail chemist because it is not treated as a clinical establishment. Re-check state FDA notifications before launch.",
    status: "pending-verification",
    audience: "website",
    source:
      "Maharashtra FDA / state notifications; Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 (reviewed for scope exclusion)",
    provision: "None identified for standalone retail chemists",
    applicability:
      "Standalone retail pharmacy (chemist) without inpatient facilities. A pharmacy attached to a hospital or nursing home should separately check whether it falls within clinical-establishment rules.",
    effectiveStatus: "No requirement identified as of the last-verified date; re-verify if notified",
    verification: "pending-verification",
    verificationNote: PRIMARY_SOURCE_UNAVAILABLE_NOTE,
  }),
  commercialItem(
    "mh-pharmacy-rec-licence-online",
    "Publish drug licence and pharmacist details online",
    "Showing the licence number, licence holder and pharmacist's registration number online is good practice and helps customers trust the store. Not a verified Maharashtra website mandate.",
    "recommended",
    "pharmacy",
    "licence-details",
  ),
  commercialItem(
    "mh-pharmacy-rec-stock",
    "Keep stock availability current",
    "Show which products are in stock and refresh the list regularly so customers do not make a wasted trip.",
    "recommended",
    "pharmacy",
    "stock-visibility",
  ),
  commercialItem(
    "mh-pharmacy-rec-prescription-guidance",
    "Explain how prescription medicines are handled",
    "A plain-language page on prescription-only medicines, without any upload, transmission or storage of prescriptions.",
    "recommended",
    "pharmacy",
    "prescription-info",
  ),
  commercialItem(
    "mh-pharmacy-opt-whatsapp",
    "WhatsApp enquiry button",
    "Adds a chat shortcut for product availability questions.",
    "optional",
    "pharmacy",
  ),
  commercialItem(
    "mh-pharmacy-opt-health-tips",
    "Health tips & articles",
    "Short, pharmacist-reviewed awareness content.",
    "optional",
    "pharmacy",
  ),
];

// ---------------------------------------------------------------------------
// Maharashtra — Clinic
// ---------------------------------------------------------------------------
export const MH_CLINIC_REQUIREMENTS: RequirementItem[] = [
  ...ceBillItems("clinic"),
  existingMaharashtraObligations("clinic"),
  telemedicineItem("clinic"),
  commercialItem(
    "mh-clinic-rec-doctor-profiles",
    "Doctor profiles with specialities",
    "Help patients understand who they will meet and what the doctor treats.",
    "recommended",
    "clinic",
    "doctor-profiles",
  ),
  commercialItem(
    "mh-clinic-rec-consultation-info",
    "Consultation timings, fees & appointment process",
    "Explain consultation hours, the fee for a first visit and how to book.",
    "recommended",
    "clinic",
    "consultation-info",
  ),
  commercialItem(
    "mh-clinic-opt-whatsapp",
    "WhatsApp enquiry button",
    "Lets patients start a chat for appointment questions.",
    "optional",
    "clinic",
  ),
];

// ---------------------------------------------------------------------------
// Maharashtra — Pathology Lab
// ---------------------------------------------------------------------------
export const MH_LABORATORY_REQUIREMENTS: RequirementItem[] = [
  ...ceBillItems("laboratory"),
  existingMaharashtraObligations("laboratory"),
  pcpndtItem("laboratory"),
  commercialItem(
    "mh-lab-rec-test-descriptions",
    "Test descriptions & preparation guidance",
    "Describe what each test checks, the sample needed and how patients should prepare.",
    "recommended",
    "laboratory",
    "test-preparation",
  ),
  commercialItem(
    "mh-lab-rec-sample-collection",
    "Sample collection information",
    "Explain collection timings, home collection and report delivery options.",
    "recommended",
    "laboratory",
    "sample-collection",
  ),
  commercialItem(
    "mh-lab-opt-home-collection",
    "Home sample collection request",
    "An enquiry-only form for home collection requests.",
    "optional",
    "laboratory",
  ),
];

// ---------------------------------------------------------------------------
// Maharashtra — Diagnostic Centre
// ---------------------------------------------------------------------------
export const MH_DIAGNOSTIC_REQUIREMENTS: RequirementItem[] = [
  ...ceBillItems("diagnostic"),
  existingMaharashtraObligations("diagnostic"),
  pcpndtItem("diagnostic"),
  aerbItem(),
  commercialItem(
    "mh-diagnostic-rec-preparation",
    "Scan preparation instructions",
    "Fasting, clothing, documents and medication guidance for each scan.",
    "recommended",
    "diagnostic",
    "preparation-instructions",
  ),
  commercialItem(
    "mh-diagnostic-rec-scope",
    "Clear scan & procedure information",
    "Explain what each scan involves and when the report will be ready.",
    "recommended",
    "diagnostic",
    "scan-info",
  ),
  commercialItem(
    "mh-diagnostic-opt-referral",
    "Referring doctor desk",
    "A dedicated contact channel for referring clinicians.",
    "optional",
    "diagnostic",
  ),
];
