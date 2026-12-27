import {
  sampleBusinessDisclaimer,
  samplePharmacyDisclaimer,
  type DemoBusiness,
} from "./types";

/** Notes shown next to a limited or unavailable line in the sample weekly stock table. */
const LIMITED_NOTE = "Limited packs left — call to confirm before visiting";
const UNAVAILABLE_NOTE = "Not available this week — ask us for an alternative";

/**
 * Uttar Pradesh sample businesses — completely fictional demonstration data.
 * Names, licence numbers, registrations, qualifications, addresses and phone
 * numbers are placeholders and must be replaced with verified details.
 */

const SAMPLE_NOTE = "Sample information — replace with verified business details.";

export const UP_PHARMACY: DemoBusiness = {
  id: "up-pharmacy",
  state: "UP",
  businessType: "pharmacy",
  isSample: true,
  name: "Curewell Pharmacy",
  initials: "CP",
  tagline: "Your neighbourhood health partner",
  established: "Est. 2016 (sample)",
  about: [
    "Curewell Pharmacy is a fictional neighbourhood pharmacy in Lucknow, used here to demonstrate the Uttar Pradesh pharmacy website configuration.",
    "This demonstration shows how a pharmacy can publish its drug licence details, appointed pharmacist details and weekly stock statement alongside a product catalogue. " + SAMPLE_NOTE,
  ],
  addressLine1: "24, Gomti Nagar Sample Market",
  addressLine2: "Vibhuti Khand, Lucknow, Uttar Pradesh 226010",
  city: "Lucknow",
  stateName: "Uttar Pradesh",
  phone: "+91 522 000 0000",
  whatsapp: "+91 522 000 0000",
  email: "lucknow@curewellpharmacy.example",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 10:00 PM" },
    { days: "Sunday", time: "10:00 AM – 8:00 PM" },
  ],
  disclaimer: samplePharmacyDisclaimer("Curewell Pharmacy, Lucknow"),
  heroImage: "/assets/pharmacy/hero/hero-home.jpg",
  heroImageAlt: "Pharmacist arranging medicine boxes on pharmacy shelves",
  heroEyebrow: "Lucknow's sample neighbourhood pharmacy",
  heroHeading: "Your health, carefully taken care of.",
  heroSubheading:
    "Genuine medicines, a qualified pharmacist on duty and clear stock information for the Gomti Nagar community. A fictional demonstration store.",
  trustPoints: [
    "Sample drug licence and licence holder published on this website",
    "Appointed pharmacist name, registration number and photograph published",
    "Weekly stock statement refreshed with a visible last-updated date",
    "Prescription-only medicines dispensed in store only — never online",
  ],
  licence: {
    licenceNumber: "Sample-UP-20B-0000 (fictional)",
    licenceHolderName: "Sample Licence Holder (fictional)",
    licensedPremises: "24, Gomti Nagar Sample Market, Vibhuti Khand, Lucknow, Uttar Pradesh 226010",
    issuingAuthority: "Drugs Control Department, Uttar Pradesh — sample entry",
  },
  pharmacist: {
    name: "Sample Pharmacist (fictional)",
    registrationNumber: "Sample Reg. No. UP/PH/0000 (fictional)",
    qualification: "B.Pharm, Registered Pharmacist (sample qualification)",
    council: "Uttar Pradesh State Pharmacy Council — sample entry",
    timings: "Mon–Sat 9:00 AM – 6:00 PM · Sun 10:00 AM – 2:00 PM",
    photoNote: "Sample photo placeholder — replace with the appointed pharmacist's photograph.",
  },
  // Sample stock snapshot for the 12 catalogue items in `src/data/pharmacy.ts`.
  // Kept as plain data so non-pharmacy routes never import the pharmacy catalogue.
  stock: {
    weekLabel: "Week of 21–27 December 2026 (sample week)",
    updatedOn: "21 December 2026, 9:00 AM (sample)",
    nextUpdateDue: "Next refresh due by 28 December 2026",
    entries: [
      { productId: "p-101", status: "available" },
      { productId: "p-102", status: "available" },
      { productId: "p-103", status: "available" },
      { productId: "p-104", status: "available" },
      { productId: "p-105", status: "available" },
      { productId: "p-106", status: "limited", note: LIMITED_NOTE },
      { productId: "p-107", status: "unavailable", note: UNAVAILABLE_NOTE },
      { productId: "p-108", status: "available" },
      { productId: "p-109", status: "available" },
      { productId: "p-110", status: "available" },
      { productId: "p-111", status: "limited", note: LIMITED_NOTE },
      { productId: "p-112", status: "available" },
    ],
  },
};

export const UP_CLINIC: DemoBusiness = {
  id: "up-clinic",
  state: "UP",
  businessType: "clinic",
  isSample: true,
  name: "Sample Care Clinic",
  initials: "SC",
  tagline: "Friendly, unhurried outpatient care",
  established: "Serving sample patients since 2015 (fictional)",
  about: [
    "Sample Care Clinic is a fictional multi-doctor outpatient clinic in Lucknow, used to demonstrate the Uttar Pradesh clinic website configuration.",
    "The website presents doctors, their qualifications and registration numbers, specialities, consultation details and an enquiry-only appointment form. " + SAMPLE_NOTE,
  ],
  addressLine1: "12, Hazratganj Sample Lane",
  addressLine2: "Hazratganj, Lucknow, Uttar Pradesh 226001",
  city: "Lucknow",
  stateName: "Uttar Pradesh",
  phone: "+91 522 000 0001",
  whatsapp: "+91 522 000 0001",
  email: "reception@samplecareclinic.example",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 2:00 PM · 5:00 PM – 8:30 PM" },
    { days: "Sunday", time: "10:00 AM – 1:00 PM (sample hours)" },
  ],
  disclaimer: sampleBusinessDisclaimer("Sample Care Clinic, Lucknow", "clinic"),
  heroImage: "/assets/industries/clinic.jpg",
  heroImageAlt: "Doctor speaking with a patient in a bright consultation room",
  heroEyebrow: "Sample clinic · Lucknow",
  heroHeading: "Thoughtful outpatient care for your family.",
  heroSubheading:
    "General medicine, paediatrics, diabetes follow-up and women's health — explained simply, with doctors' qualifications and consultation details shown openly. A fictional demonstration clinic.",
  trustPoints: [
    "Every doctor's qualification and registration number listed (sample entries)",
    "Evening and Sunday consultation hours for working families",
    "Clear consultation fees shown before you visit",
    "Enquiry-only appointment form — no patient details are stored",
  ],
  practitioners: [
    {
      name: "Dr. A. Sample (fictional)",
      role: "General Physician",
      qualification: "MBBS, MD (General Medicine) — sample qualifications",
      registrationNumber: "Sample Reg. No. UP/MC/0000 (fictional)",
      council: "Uttar Pradesh Medical Council — sample entry",
      specialities: ["General medicine", "Diabetes & blood pressure follow-up", "Seasonal infections"],
    },
    {
      name: "Dr. B. Sample (fictional)",
      role: "Paediatrician",
      qualification: "MBBS, DCH (sample qualifications)",
      registrationNumber: "Sample Reg. No. UP/MC/0001 (fictional)",
      council: "Uttar Pradesh Medical Council — sample entry",
      specialities: ["Child health checks", "Vaccination advice", "Growth & nutrition guidance"],
    },
    {
      name: "Dr. C. Sample (fictional)",
      role: "Women's Health",
      qualification: "MBBS, DGO (sample qualifications)",
      registrationNumber: "Sample Reg. No. UP/MC/0002 (fictional)",
      council: "Uttar Pradesh Medical Council — sample entry",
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
};

export const UP_LABORATORY: DemoBusiness = {
  id: "up-laboratory",
  state: "UP",
  businessType: "laboratory",
  isSample: true,
  name: "Sample Pathology Lab",
  initials: "SP",
  tagline: "Reliable reports, explained clearly",
  established: "Sample lab serving Lucknow since 2012 (fictional)",
  about: [
    "Sample Pathology Lab is a fictional pathology laboratory in Lucknow, used to demonstrate the Uttar Pradesh pathology lab website configuration.",
    "The website presents the test catalogue with descriptions, health packages, sample collection details, preparation instructions and a sample investigation rate list. " + SAMPLE_NOTE,
  ],
  addressLine1: "8, Aliganj Sample Road",
  addressLine2: "Aliganj, Lucknow, Uttar Pradesh 226024",
  city: "Lucknow",
  stateName: "Uttar Pradesh",
  phone: "+91 522 000 0002",
  whatsapp: "+91 522 000 0002",
  email: "care@samplepathlab.example",
  hours: [
    { days: "Monday – Saturday", time: "7:00 AM – 8:00 PM" },
    { days: "Sunday", time: "7:00 AM – 12:00 PM (sample collection only)" },
  ],
  disclaimer: sampleBusinessDisclaimer("Sample Pathology Lab, Lucknow", "pathology laboratory"),
  heroImage: "/assets/industries/laboratory.jpg",
  heroImageAlt: "Laboratory technician examining samples under a microscope",
  heroEyebrow: "Sample pathology lab · Lucknow",
  heroHeading: "Clear answers from your lab tests.",
  heroSubheading:
    "A searchable test catalogue, transparent sample rates, preparation instructions and collection details — all in one place. A fictional demonstration laboratory.",
  trustPoints: [
    "Test-wise sample rate list published on the website",
    "Preparation instructions shown before you book a test",
    "Sample collection timings and report delivery options explained",
    "Pathologist credentials listed (sample entries)",
  ],
  practitioners: [
    {
      name: "Dr. S. Sample (fictional)",
      role: "Consultant Pathologist",
      qualification: "MBBS, MD (Pathology) — sample qualifications",
      registrationNumber: "Sample Reg. No. UP/MC/0003 (fictional)",
      council: "Uttar Pradesh Medical Council — sample entry",
      specialities: ["Haematology", "Clinical pathology", "Report interpretation support"],
    },
    {
      name: "Dr. T. Sample (fictional)",
      role: "Consultant Biochemist",
      qualification: "MBBS, MD (Biochemistry) — sample qualifications",
      registrationNumber: "Sample Reg. No. UP/MC/0004 (fictional)",
      council: "Uttar Pradesh Medical Council — sample entry",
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
};

export const UP_DIAGNOSTIC: DemoBusiness = {
  id: "up-diagnostic",
  state: "UP",
  businessType: "diagnostic",
  isSample: true,
  name: "Sample Diagnostic Centre",
  initials: "SD",
  tagline: "Imaging with clear patient guidance",
  established: "Sample diagnostic centre in Lucknow since 2011 (fictional)",
  about: [
    "Sample Diagnostic Centre is a fictional imaging and diagnostic centre in Lucknow, used to demonstrate the Uttar Pradesh diagnostic centre website configuration.",
    "The website presents imaging services, what each scan involves, preparation instructions, sample service rates and centre details. " + SAMPLE_NOTE,
  ],
  addressLine1: "55, Gomti Nagar Sample Extension",
  addressLine2: "Vikas Khand, Lucknow, Uttar Pradesh 226010",
  city: "Lucknow",
  stateName: "Uttar Pradesh",
  phone: "+91 522 000 0003",
  whatsapp: "+91 522 000 0003",
  email: "appointments@samplediagnostics.example",
  hours: [
    { days: "Monday – Saturday", time: "7:00 AM – 9:00 PM" },
    { days: "Sunday", time: "8:00 AM – 2:00 PM (sample hours)" },
  ],
  disclaimer: sampleBusinessDisclaimer("Sample Diagnostic Centre, Lucknow", "diagnostic centre"),
  heroImage: "/assets/industries/diagnostic.jpg",
  heroImageAlt: "MRI scanner in a diagnostic examination room",
  heroEyebrow: "Sample diagnostic centre · Lucknow",
  heroHeading: "Scans you can prepare for, without guesswork.",
  heroSubheading:
    "X-ray, ultrasound, CT, MRI, ECG, echo and mammography — each with a plain-language description, preparation instructions and a sample rate. A fictional demonstration centre.",
  trustPoints: [
    "Scan-wise sample rates published on the website",
    "Preparation instructions for every scan, before you arrive",
    "Reports timed clearly — same day for most studies",
    "Radiologist credentials listed (sample entries)",
  ],
  practitioners: [
    {
      name: "Dr. R. Sample (fictional)",
      role: "Consultant Radiologist",
      qualification: "MBBS, DMRD (sample qualifications)",
      registrationNumber: "Sample Reg. No. UP/MC/0005 (fictional)",
      council: "Uttar Pradesh Medical Council — sample entry",
      specialities: ["X-ray reporting", "Ultrasound", "CT & MRI reporting"],
    },
    {
      name: "Dr. M. Sample (fictional)",
      role: "Consultant Radiologist (Cardiac Imaging)",
      qualification: "MBBS, MD (Radiodiagnosis) — sample qualifications",
      registrationNumber: "Sample Reg. No. UP/MC/0006 (fictional)",
      council: "Uttar Pradesh Medical Council — sample entry",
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
        label: "PCPNDT registration",
        value: "Sample entry — applicable only if ultrasound / prenatal diagnostics are offered",
        note: "Replace with the centre's verified registration details before publishing.",
      },
      {
        label: "AERB registration (radiological equipment)",
        value: "Sample entry — applicable to X-ray, CT and other radiation equipment",
        note: "Not displayed as a verified credential in this demonstration.",
      },
      {
        label: "Quality accreditation",
        value: "Not claimed in this demonstration",
        note: "Add only if the centre holds a current, verifiable accreditation.",
      },
    ],
  },
};

export const UP_DEMO_BUSINESSES: Record<string, DemoBusiness> = {
  [UP_PHARMACY.id]: UP_PHARMACY,
  [UP_CLINIC.id]: UP_CLINIC,
  [UP_LABORATORY.id]: UP_LABORATORY,
  [UP_DIAGNOSTIC.id]: UP_DIAGNOSTIC,
};
