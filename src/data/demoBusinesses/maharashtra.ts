import {
  sampleBusinessDisclaimer,
  samplePharmacyDisclaimer,
  type DemoBusiness,
  type DemoPatientRights,
} from "./types";

/** Notes shown next to a limited or unavailable line in the sample stock table. */
const LIMITED_NOTE = "Limited packs left — call to confirm before visiting";
const UNAVAILABLE_NOTE = "Not available this week — ask us for an alternative";

/**
 * Maharashtra sample businesses — completely fictional demonstration data.
 * Names, registration numbers, qualifications, addresses and phone numbers are
 * placeholders and must be replaced with verified details.
 */

const SAMPLE_NOTE = "Sample information — replace with verified business details.";

/**
 * Sample patient-rights and billing charter. Used only for Maharashtra clinic,
 * laboratory and diagnostic configurations, where the 2026 Clinical
 * Establishments Bill proposes such a disclosure (pending verification).
 */
const SAMPLE_PATIENT_RIGHTS: DemoPatientRights = {
  intro:
    "Sample patient-rights and billing information. Replace this text with the establishment's verified policy. It is shown here because the Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 proposes a patient-rights and billing disclosure — the Bill's commencement has not been verified and this is not legal advice.",
  rights: [
    "To receive respectful, dignified care without discrimination.",
    "To be informed about your condition, the options available and the expected cost of care, in a language you understand.",
    "To give informed consent before any procedure, and to refuse or withdraw consent.",
    "To seek a second opinion and to receive a copy of your medical record, subject to applicable law.",
    "To know the name and qualifications of the practitioners treating you.",
    "To raise a concern or grievance and receive a response within a reasonable time.",
  ],
  billing: [
    "Ask for a written estimate before planned treatment, packages or scanning studies, wherever practicable.",
    "Receive an itemised bill explaining the charges for consultation, investigations, procedures and consumables.",
    "Be informed in advance about charges that are not included in a package.",
    "Receive information about government schemes or insurance empanelment the establishment participates in — only where such participation actually exists.",
  ],
  grievance:
    "Sample grievance contact: Centre Manager, +91 20 000 0000, grievance@samplecare.example — replace with the establishment's verified grievance officer name, phone and email.",
};

export const MH_PHARMACY: DemoBusiness = {
  id: "mh-pharmacy",
  state: "MH",
  businessType: "pharmacy",
  isSample: true,
  name: "Curewell Pharmacy",
  initials: "CP",
  tagline: "Your neighbourhood health partner",
  established: "Est. 2018 (sample)",
  about: [
    "Curewell Pharmacy is a fictional neighbourhood pharmacy in Pune, used here to demonstrate the Maharashtra pharmacy website configuration.",
    "This demonstration shows how a standalone retail chemist can publish its drug licence and pharmacist details and keep stock availability current. It is not presented as a clinical establishment. " + SAMPLE_NOTE,
  ],
  addressLine1: "Shop 3, Sample Residency, FC Road Sample Area",
  addressLine2: "Shivajinagar, Pune, Maharashtra 411005",
  city: "Pune",
  stateName: "Maharashtra",
  phone: "+91 20 000 0000",
  whatsapp: "+91 20 000 0000",
  email: "pune@curewellpharmacy.example",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 10:00 PM" },
    { days: "Sunday", time: "10:00 AM – 8:00 PM" },
  ],
  disclaimer: samplePharmacyDisclaimer("Curewell Pharmacy, Pune"),
  heroImage: "/assets/pharmacy/hero/hero-home.jpg",
  heroImageAlt: "Pharmacist arranging medicine boxes on pharmacy shelves",
  heroEyebrow: "Pune's sample neighbourhood pharmacy",
  heroHeading: "Your health, carefully taken care of.",
  heroSubheading:
    "Genuine medicines, a qualified pharmacist on duty and clear stock availability for the Shivajinagar community. A fictional demonstration store.",
  trustPoints: [
    "Sample drug licence and licence holder details published on this website",
    "Appointed pharmacist name and registration number published",
    "Stock availability checked and refreshed regularly",
    "Prescription-only medicines dispensed in store only — never online",
  ],
  licence: {
    licenceNumber: "Sample-MH-20B-0000 (fictional)",
    licenceHolderName: "Sample Licence Holder (fictional)",
    licensedPremises: "Shop 3, Sample Residency, FC Road Sample Area, Shivajinagar, Pune, Maharashtra 411005",
    issuingAuthority: "Maharashtra Food and Drug Administration — sample entry",
  },
  pharmacist: {
    name: "Sample Pharmacist (fictional)",
    registrationNumber: "Sample Reg. No. MH/PH/0000 (fictional)",
    qualification: "B.Pharm, Registered Pharmacist (sample qualification)",
    council: "Maharashtra State Pharmacy Council — sample entry",
    timings: "Mon–Sat 9:00 AM – 6:00 PM · Sun 10:00 AM – 2:00 PM",
    photoNote: "Sample photo placeholder — replace with the appointed pharmacist's photograph.",
  },
  // Sample stock snapshot for the 12 catalogue items in `src/data/pharmacy.ts`.
  // Kept as plain data so non-pharmacy routes never import the pharmacy catalogue.
  stock: {
    weekLabel: "Stock status — sample snapshot",
    updatedOn: "23 December 2026, 9:00 AM (sample)",
    nextUpdateDue: "Stock availability is refreshed weekly (next check due 30 December 2026)",
    entries: [
      { productId: "p-101", status: "available" },
      { productId: "p-102", status: "available" },
      { productId: "p-103", status: "available" },
      { productId: "p-104", status: "available" },
      { productId: "p-105", status: "available" },
      { productId: "p-106", status: "available" },
      { productId: "p-107", status: "unavailable", note: UNAVAILABLE_NOTE },
      { productId: "p-108", status: "available" },
      { productId: "p-109", status: "limited", note: LIMITED_NOTE },
      { productId: "p-110", status: "available" },
      { productId: "p-111", status: "available" },
      { productId: "p-112", status: "available" },
    ],
  },
};

export const MH_CLINIC: DemoBusiness = {
  id: "mh-clinic",
  state: "MH",
  businessType: "clinic",
  isSample: true,
  name: "Sample Care Clinic",
  initials: "SC",
  tagline: "Friendly, unhurried outpatient care",
  established: "Serving sample patients since 2014 (fictional)",
  about: [
    "Sample Care Clinic is a fictional multi-doctor outpatient clinic in Pune, used to demonstrate the Maharashtra clinic website configuration.",
    "Alongside doctor profiles, qualifications and consultation details, this configuration includes the registration, rate-list and patient-rights information proposed under the Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 — marked as sample content pending verification of commencement. " + SAMPLE_NOTE,
  ],
  addressLine1: "1st Floor, Sample Plaza, JM Road Sample Area",
  addressLine2: "Deccan Gymkhana, Pune, Maharashtra 411004",
  city: "Pune",
  stateName: "Maharashtra",
  phone: "+91 20 000 0001",
  whatsapp: "+91 20 000 0001",
  email: "reception@samplecareclinic.example",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 2:00 PM · 5:00 PM – 8:30 PM" },
    { days: "Sunday", time: "10:00 AM – 1:00 PM (sample hours)" },
  ],
  disclaimer: sampleBusinessDisclaimer("Sample Care Clinic, Pune", "clinic"),
  heroImage: "/assets/industries/clinic.jpg",
  heroImageAlt: "Doctor speaking with a patient in a bright consultation room",
  heroEyebrow: "Sample clinic · Pune",
  heroHeading: "Thoughtful outpatient care for your family.",
  heroSubheading:
    "General medicine, paediatrics, diabetes follow-up and women's health — with doctors' qualifications, a sample rate list and patient-rights information shown openly. A fictional demonstration clinic.",
  trustPoints: [
    "Every doctor's qualification and registration number listed (sample entries)",
    "Consultation and procedure rates published as a sample list",
    "Registration details and patient-rights information shown (sample entries)",
    "Enquiry-only appointment form — no patient details are stored",
  ],
  registration: {
    number: "Sample CE Registration No. MH/CE/0000 (fictional)",
    authority: "Sample clinical establishment registering authority entry — replace with verified details",
    validUntil: "Sample validity: 31 March 2028 (fictional)",
  },
  practitioners: [
    {
      name: "Dr. A. Sample (fictional)",
      role: "General Physician",
      qualification: "MBBS, MD (General Medicine) — sample qualifications",
      registrationNumber: "Sample Reg. No. MH/MC/0000 (fictional)",
      council: "Maharashtra Medical Council — sample entry",
      specialities: ["General medicine", "Diabetes & blood pressure follow-up", "Seasonal infections"],
    },
    {
      name: "Dr. B. Sample (fictional)",
      role: "Paediatrician",
      qualification: "MBBS, DCH (sample qualifications)",
      registrationNumber: "Sample Reg. No. MH/MC/0001 (fictional)",
      council: "Maharashtra Medical Council — sample entry",
      specialities: ["Child health checks", "Vaccination advice", "Growth & nutrition guidance"],
    },
    {
      name: "Dr. C. Sample (fictional)",
      role: "Women's Health",
      qualification: "MBBS, DGO (sample qualifications)",
      registrationNumber: "Sample Reg. No. MH/MC/0002 (fictional)",
      council: "Maharashtra Medical Council — sample entry",
      specialities: ["Routine gynaecological consultation", "Preventive health advice"],
    },
  ],
  consultation: {
    timings: "Mon–Sat: 9:00 AM – 2:00 PM and 5:00 PM – 8:30 PM · Sun: 10:00 AM – 1:00 PM",
    fee: "General consultation from ₹300 (sample fee)",
    bookingNote:
      "Appointment enquiries received through this website are not transmitted in this demonstration. Call the reception number to confirm a slot.",
    bringAlong: [
      "A photo ID and your previous prescriptions or reports",
      "A list of medicines you currently take, including any supplements",
      "Insurance or scheme documents, if you plan to use them",
    ],
    telemedicineNote:
      "Online consultation is not offered at this sample clinic. If the clinic later starts teleconsultation, the Telemedicine Practice Guidelines, 2020 apply.",
  },
  patientRights: SAMPLE_PATIENT_RIGHTS,
};

export const MH_LABORATORY: DemoBusiness = {
  id: "mh-laboratory",
  state: "MH",
  businessType: "laboratory",
  isSample: true,
  name: "Sample Pathology Lab",
  initials: "SP",
  tagline: "Reliable reports, explained clearly",
  established: "Sample lab serving Pune since 2013 (fictional)",
  about: [
    "Sample Pathology Lab is a fictional pathology laboratory in Pune, used to demonstrate the Maharashtra pathology lab website configuration.",
    "The website presents the test catalogue and packages, collection and preparation details, an investigation rate list, and the registration, practitioner and patient-rights information proposed under the Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 — marked as sample content pending verification of commencement. " + SAMPLE_NOTE,
  ],
  addressLine1: "Shop 2, Sample Chambers, Karve Road Sample Area",
  addressLine2: "Kothrud, Pune, Maharashtra 411038",
  city: "Pune",
  stateName: "Maharashtra",
  phone: "+91 20 000 0002",
  whatsapp: "+91 20 000 0002",
  email: "care@samplepathlab.example",
  hours: [
    { days: "Monday – Saturday", time: "7:00 AM – 8:00 PM" },
    { days: "Sunday", time: "7:00 AM – 12:00 PM (sample collection only)" },
  ],
  disclaimer: sampleBusinessDisclaimer("Sample Pathology Lab, Pune", "pathology laboratory"),
  heroImage: "/assets/industries/laboratory.jpg",
  heroImageAlt: "Laboratory technician examining samples under a microscope",
  heroEyebrow: "Sample pathology lab · Pune",
  heroHeading: "Clear answers from your lab tests.",
  heroSubheading:
    "A searchable test catalogue, transparent sample rates, preparation instructions and collection details — all in one place. A fictional demonstration laboratory.",
  trustPoints: [
    "Test-wise sample rate list published on the website",
    "Preparation instructions shown before you book a test",
    "Registration details and pathologist credentials shown (sample entries)",
    "Patient-rights and billing information published as a sample charter",
  ],
  registration: {
    number: "Sample CE Registration No. MH/CE/0001 (fictional)",
    authority: "Sample clinical establishment registering authority entry — replace with verified details",
    validUntil: "Sample validity: 31 March 2028 (fictional)",
  },
  practitioners: [
    {
      name: "Dr. S. Sample (fictional)",
      role: "Consultant Pathologist",
      qualification: "MBBS, MD (Pathology) — sample qualifications",
      registrationNumber: "Sample Reg. No. MH/MC/0003 (fictional)",
      council: "Maharashtra Medical Council — sample entry",
      specialities: ["Haematology", "Clinical pathology", "Report interpretation support"],
    },
    {
      name: "Dr. T. Sample (fictional)",
      role: "Consultant Biochemist",
      qualification: "MBBS, MD (Biochemistry) — sample qualifications",
      registrationNumber: "Sample Reg. No. MH/MC/0004 (fictional)",
      council: "Maharashtra Medical Council — sample entry",
      specialities: ["Biochemistry", "Hormone assays", "Quality control"],
    },
  ],
  sampleCollection: {
    intro:
      "Sample collection is available at the laboratory counter during opening hours. Home collection is not offered in this demonstration.",
    items: [
      {
        title: "Walk-in collection",
        body: "Visit the collection counter with your doctor's prescription. Most routine blood samples take less than ten minutes.",
      },
      {
        title: "Fasting tests",
        body: "For fasting tests, collect the sample within the fasting window advised in the preparation section. Carry your medicines list.",
      },
      {
        title: "Report delivery",
        body: "Reports can be collected from the counter or sent by email or WhatsApp to the contact details you provide in person. No reports are delivered through this demonstration website.",
      },
      {
        title: "What to carry",
        body: "Doctor's prescription, photo ID and any previous reports you want the pathologist to compare.",
      },
    ],
  },
  patientRights: SAMPLE_PATIENT_RIGHTS,
};

export const MH_DIAGNOSTIC: DemoBusiness = {
  id: "mh-diagnostic",
  state: "MH",
  businessType: "diagnostic",
  isSample: true,
  name: "Sample Diagnostic Centre",
  initials: "SD",
  tagline: "Imaging with clear patient guidance",
  established: "Sample diagnostic centre in Pune since 2010 (fictional)",
  about: [
    "Sample Diagnostic Centre is a fictional imaging and diagnostic centre in Pune, used to demonstrate the Maharashtra diagnostic centre website configuration.",
    "The website presents imaging services, scan information, preparation instructions, sample service rates, centre details and the registration, practitioner and patient-rights information proposed under the Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 — marked as sample content pending verification of commencement. " + SAMPLE_NOTE,
  ],
  addressLine1: "Plot 7, Sample Health Hub, Baner Road Sample Area",
  addressLine2: "Baner, Pune, Maharashtra 411045",
  city: "Pune",
  stateName: "Maharashtra",
  phone: "+91 20 000 0003",
  whatsapp: "+91 20 000 0003",
  email: "appointments@samplediagnostics.example",
  hours: [
    { days: "Monday – Saturday", time: "7:00 AM – 9:00 PM" },
    { days: "Sunday", time: "8:00 AM – 2:00 PM (sample hours)" },
  ],
  disclaimer: sampleBusinessDisclaimer("Sample Diagnostic Centre, Pune", "diagnostic centre"),
  heroImage: "/assets/industries/diagnostic.jpg",
  heroImageAlt: "MRI scanner in a diagnostic examination room",
  heroEyebrow: "Sample diagnostic centre · Pune",
  heroHeading: "Scans you can prepare for, without guesswork.",
  heroSubheading:
    "X-ray, ultrasound, CT, MRI, ECG, echo and mammography — each with a plain-language description, preparation instructions and a sample rate. A fictional demonstration centre.",
  trustPoints: [
    "Scan-wise sample rates published on the website",
    "Preparation instructions for every scan, before you arrive",
    "Registration details and radiologist credentials shown (sample entries)",
    "Patient-rights and billing information published as a sample charter",
  ],
  registration: {
    number: "Sample CE Registration No. MH/CE/0002 (fictional)",
    authority: "Sample clinical establishment registering authority entry — replace with verified details",
    validUntil: "Sample validity: 31 March 2028 (fictional)",
  },
  practitioners: [
    {
      name: "Dr. R. Sample (fictional)",
      role: "Consultant Radiologist",
      qualification: "MBBS, DMRD (sample qualifications)",
      registrationNumber: "Sample Reg. No. MH/MC/0005 (fictional)",
      council: "Maharashtra Medical Council — sample entry",
      specialities: ["X-ray reporting", "Ultrasound", "CT & MRI reporting"],
    },
    {
      name: "Dr. M. Sample (fictional)",
      role: "Consultant Radiologist (Cardiac Imaging)",
      qualification: "MBBS, MD (Radiodiagnosis) — sample qualifications",
      registrationNumber: "Sample Reg. No. MH/MC/0006 (fictional)",
      council: "Maharashtra Medical Council — sample entry",
      specialities: ["2D Echocardiography", "Cardiac CT", "Mammography"],
    },
  ],
  centreDetails: {
    intro:
      "Sample Diagnostic Centre is a fictional single-location imaging centre. Equipment and credential entries below are samples and do not describe a real facility.",
    equipment: [
      "Digital X-ray unit",
      "Colour Doppler ultrasound",
      "16-slice CT scanner",
      "1.5 Tesla MRI system",
      "12-lead ECG and 2D echo machine",
      "Digital mammography unit",
    ],
    credentials: [
      {
        label: "Clinical establishment registration",
        value: "Sample CE Registration No. MH/CE/0002 (fictional)",
        note: "Proposed disclosure under the Maharashtra Clinical Establishments Bill, 2026 — replace with verified registration details.",
      },
      {
        label: "PCPNDT registration",
        value: "Sample entry — applicable only if ultrasound / prenatal diagnostics are offered",
        note: "Replace with the centre's verified registration details before publishing.",
      },
      {
        label: "AERB registration (radiological equipment)",
        value: "Sample entry — applicable to X-ray, CT and other radiation equipment",
        note: "Not displayed as a verified credential in this demonstration.",
      },
    ],
  },
  patientRights: SAMPLE_PATIENT_RIGHTS,
};

export const MH_DEMO_BUSINESSES: Record<string, DemoBusiness> = {
  [MH_PHARMACY.id]: MH_PHARMACY,
  [MH_CLINIC.id]: MH_CLINIC,
  [MH_LABORATORY.id]: MH_LABORATORY,
  [MH_DIAGNOSTIC.id]: MH_DIAGNOSTIC,
};
