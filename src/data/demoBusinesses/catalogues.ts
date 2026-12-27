/**
 * Business-type catalogues shared by both state demonstrations.
 * Every name, rate and description is fictional sample content.
 *
 * This module deliberately holds no pharmacy catalogue data: the pharmacy
 * product catalogue lives in `src/data/pharmacy.ts` and is only imported by
 * the lazy-loaded pharmacy chunks, so clinic, laboratory and diagnostic
 * routes never download it.
 */

// ---------------------------------------------------------------------------
// Clinic
// ---------------------------------------------------------------------------
export interface ClinicService {
  id: string;
  name: string;
  description: string;
  duration: string;
  rate: number;
}

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: "general-medicine",
    name: "General Medicine",
    description: "Consultation for fever, infections, blood pressure, diabetes reviews and everyday health concerns.",
    duration: "15–20 min",
    rate: 300,
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    description: "Child health checks, growth and nutrition guidance, and vaccination advice.",
    duration: "15–20 min",
    rate: 400,
  },
  {
    id: "diabetes-hypertension",
    name: "Diabetes & Blood Pressure Clinic",
    description: "Follow-up visits for people living with diabetes or high blood pressure, with medicine review.",
    duration: "20 min",
    rate: 350,
  },
  {
    id: "womens-health",
    name: "Women's Health",
    description: "Routine gynaecological consultation and preventive health advice.",
    duration: "20 min",
    rate: 400,
  },
  {
    id: "dressings",
    name: "Minor Procedures & Dressings",
    description: "Basic wound dressing and injection administration by the nursing team (sample service).",
    duration: "10–15 min",
    rate: 200,
  },
];

export const CLINIC_RATE_LIST: { name: string; rate: number; note: string }[] = [
  { name: "General consultation (first visit)", rate: 300, note: "Includes basic vitals check" },
  { name: "Follow-up consultation within 7 days", rate: 150, note: "Same speciality only" },
  { name: "Paediatric consultation", rate: 400, note: "Sample rate" },
  { name: "Diabetes / blood pressure review", rate: 350, note: "Sample rate" },
  { name: "Dressing", rate: 200, note: "Consumables extra, if any" },
  { name: "Injection administration", rate: 100, note: "Medicine cost not included" },
];

// ---------------------------------------------------------------------------
// Pathology laboratory
// ---------------------------------------------------------------------------
export interface LabTest {
  id: string;
  name: string;
  category: "Haematology" | "Biochemistry" | "Hormones" | "Vitamins" | "Clinical Pathology" | "Microbiology";
  description: string;
  sampleType: string;
  reportTime: string;
  preparation: string;
  rate: number;
}

export const LAB_TESTS: LabTest[] = [
  {
    id: "cbc",
    name: "Complete Blood Count (CBC)",
    category: "Haematology",
    description: "Measures haemoglobin, red and white blood cells and platelets to screen for anaemia, infection and several other conditions.",
    sampleType: "Whole blood (EDTA tube)",
    reportTime: "Same day",
    preparation: "No fasting required. Tell the technician if you are taking blood thinners.",
    rate: 350,
  },
  {
    id: "esr",
    name: "Erythrocyte Sedimentation Rate (ESR)",
    category: "Haematology",
    description: "A general marker of inflammation, often advised alongside other tests.",
    sampleType: "Whole blood (EDTA tube)",
    reportTime: "Same day",
    preparation: "No fasting required.",
    rate: 150,
  },
  {
    id: "fbs",
    name: "Fasting Blood Sugar (FBS)",
    category: "Biochemistry",
    description: "Measures blood glucose after an overnight fast to screen for or monitor diabetes.",
    sampleType: "Plasma (fluoride tube)",
    reportTime: "Same day",
    preparation: "Fast for 8–10 hours. Water is allowed. Do not skip prescribed medicines unless your doctor advises it.",
    rate: 120,
  },
  {
    id: "hba1c",
    name: "HbA1c (Glycated Haemoglobin)",
    category: "Biochemistry",
    description: "Reflects average blood sugar over the last 2–3 months and is used to monitor diabetes control.",
    sampleType: "Whole blood (EDTA tube)",
    reportTime: "Same day",
    preparation: "No fasting required.",
    rate: 550,
  },
  {
    id: "lipid-profile",
    name: "Lipid Profile",
    category: "Biochemistry",
    description: "Measures total cholesterol, HDL, LDL, VLDL and triglycerides to assess heart-health risk.",
    sampleType: "Serum",
    reportTime: "Same day",
    preparation: "Fast for 10–12 hours. Water is allowed. Avoid alcohol for 24 hours before the test.",
    rate: 600,
  },
  {
    id: "lft",
    name: "Liver Function Test (LFT)",
    category: "Biochemistry",
    description: "Checks liver enzymes, bilirubin, proteins and other markers of liver health.",
    sampleType: "Serum",
    reportTime: "Same day",
    preparation: "An 8-hour fast is preferred. Avoid alcohol for 24 hours before the test.",
    rate: 650,
  },
  {
    id: "kft",
    name: "Kidney Function Test (KFT)",
    category: "Biochemistry",
    description: "Measures urea, creatinine, uric acid and electrolytes to assess kidney function.",
    sampleType: "Serum",
    reportTime: "Same day",
    preparation: "No fasting required. Stay normally hydrated.",
    rate: 650,
  },
  {
    id: "thyroid-profile",
    name: "Thyroid Profile (T3, T4, TSH)",
    category: "Hormones",
    description: "Screens for an underactive or overactive thyroid and helps interpret symptoms such as fatigue or weight change.",
    sampleType: "Serum",
    reportTime: "Same day",
    preparation: "No fasting required. If you take thyroid medicine, take it after the sample is collected.",
    rate: 550,
  },
  {
    id: "vitamin-d",
    name: "Vitamin D (25-OH)",
    category: "Vitamins",
    description: "Checks vitamin D levels, which matter for bone health.",
    sampleType: "Serum",
    reportTime: "1–2 working days",
    preparation: "No fasting required.",
    rate: 1200,
  },
  {
    id: "vitamin-b12",
    name: "Vitamin B12",
    category: "Vitamins",
    description: "Helps investigate anaemia, tingling in the hands or feet, and fatigue linked to B12 deficiency.",
    sampleType: "Serum",
    reportTime: "1–2 working days",
    preparation: "No fasting required. Mention any vitamin supplements you are taking.",
    rate: 800,
  },
  {
    id: "urine-routine",
    name: "Urine Routine & Microscopy",
    category: "Clinical Pathology",
    description: "Screens for urinary infection, blood, protein and crystals in a urine sample.",
    sampleType: "Urine",
    reportTime: "Same day",
    preparation: "First morning sample is preferred. Collect a mid-stream sample in the sterile container provided.",
    rate: 200,
  },
  {
    id: "urine-culture",
    name: "Urine Culture & Sensitivity",
    category: "Microbiology",
    description: "Identifies bacteria in a urine sample and which antibiotics are likely to work against them.",
    sampleType: "Urine",
    reportTime: "48–72 hours",
    preparation: "Collect a mid-stream sample in the sterile container provided. Inform the lab if you are already taking antibiotics.",
    rate: 700,
  },
];

export interface LabPackage {
  id: string;
  name: string;
  description: string;
  includes: string[];
  rate: number;
  strikeRate: number;
  preparation: string;
}

export const LAB_PACKAGES: LabPackage[] = [
  {
    id: "basic-health",
    name: "Basic Health Checkup",
    description: "A practical yearly screen for adults with no major complaints.",
    includes: ["CBC", "Fasting Blood Sugar", "Lipid Profile", "Urine Routine", "ESR"],
    rate: 1499,
    strikeRate: 1820,
    preparation: "Fast for 10–12 hours. Water is allowed.",
  },
  {
    id: "diabetes-care",
    name: "Diabetes Care Package",
    description: "For people monitoring diabetes or newly advised sugar tests.",
    includes: ["Fasting Blood Sugar", "HbA1c", "Kidney Function Test", "Urine Routine"],
    rate: 1399,
    strikeRate: 1670,
    preparation: "Fast for 8–10 hours. Water is allowed.",
  },
  {
    id: "thyroid-womens-wellness",
    name: "Thyroid & Wellness Package",
    description: "Combines thyroid and nutrition-related tests often advised together for women.",
    includes: ["Thyroid Profile (T3, T4, TSH)", "CBC", "Vitamin D", "Vitamin B12"],
    rate: 2499,
    strikeRate: 3100,
    preparation: "No fasting required. Take thyroid medicine after sample collection.",
  },
  {
    id: "full-body",
    name: "Full Body Checkup",
    description: "A broader annual screen covering blood, liver, kidney, thyroid and urine tests.",
    includes: ["CBC", "Fasting Blood Sugar", "Lipid Profile", "LFT", "KFT", "Thyroid Profile", "Urine Routine"],
    rate: 2999,
    strikeRate: 3670,
    preparation: "Fast for 10–12 hours. Water is allowed.",
  },
];

// ---------------------------------------------------------------------------
// Diagnostic centre
// ---------------------------------------------------------------------------
export interface DiagnosticService {
  id: string;
  name: string;
  modality: string;
  description: string;
  duration: string;
  reportTime: string;
  rate: number;
  preparation: string[];
  note?: string;
}

export const DIAGNOSTIC_SERVICES: DiagnosticService[] = [
  {
    id: "xray",
    name: "Digital X-Ray (Chest / Limb)",
    modality: "X-Ray",
    description: "Digital radiography for chest, bone and joint complaints. A qualified radiographer performs the study and a radiologist reports it.",
    duration: "10–15 minutes",
    reportTime: "Same day",
    rate: 300,
    preparation: [
      "Wear loose clothing without metal buttons, zips or jewellery.",
      "Carry your doctor's prescription and any previous X-rays.",
      "Tell the staff if you may be pregnant.",
    ],
  },
  {
    id: "usg-abdomen",
    name: "Ultrasound — Abdomen & Pelvis",
    modality: "Ultrasound",
    description: "Uses sound waves to examine the liver, gallbladder, kidneys, bladder and pelvic organs.",
    duration: "20–30 minutes",
    reportTime: "Same day",
    rate: 800,
    preparation: [
      "Fast for 6–8 hours for an abdominal scan.",
      "Drink 3–4 glasses of water about an hour before a pelvic scan and avoid passing urine.",
      "Carry your doctor's prescription and previous reports.",
    ],
  },
  {
    id: "usg-obstetric",
    name: "Obstetric Ultrasound",
    modality: "Ultrasound",
    description: "Pregnancy ultrasound performed by a radiologist, strictly for the medical purpose advised by your doctor.",
    duration: "20–30 minutes",
    reportTime: "Same day",
    rate: 900,
    preparation: [
      "No fasting is required unless your doctor advises otherwise.",
      "Carry your prescription, previous scans and antenatal records.",
    ],
    note: "Sex determination of the foetus is not performed at this centre and is prohibited by law under the PCPNDT Act. Sample information only.",
  },
  {
    id: "ecg",
    name: "ECG (Electrocardiogram)",
    modality: "Cardiac Diagnostics",
    description: "Records the heart's electrical activity to look for rhythm or blood-flow problems.",
    duration: "10 minutes",
    reportTime: "Same day",
    rate: 250,
    preparation: [
      "Avoid applying body lotion or oil on the chest before the test.",
      "Carry your doctor's prescription and a list of current medicines.",
    ],
  },
  {
    id: "echo",
    name: "2D Echocardiography",
    modality: "Cardiac Diagnostics",
    description: "An ultrasound of the heart that shows chamber size, valve function and pumping capacity.",
    duration: "30–40 minutes",
    reportTime: "Same day",
    rate: 1200,
    preparation: [
      "No fasting is required.",
      "Carry your doctor's prescription and previous echo reports, if any.",
    ],
  },
  {
    id: "ct-head",
    name: "CT Scan — Head",
    modality: "CT",
    description: "Cross-sectional images of the brain used for headache, injury, stroke and other neurological complaints.",
    duration: "15–20 minutes",
    reportTime: "Within 24 hours",
    rate: 2200,
    preparation: [
      "Remove metal objects from the head, including hairpins and earrings.",
      "Carry your doctor's prescription and previous scans.",
      "Tell the staff if you may be pregnant, have kidney disease or are allergic to contrast dye.",
    ],
  },
  {
    id: "ct-chest",
    name: "CT Scan — Chest",
    modality: "CT",
    description: "Detailed cross-sectional images of the lungs and chest structures.",
    duration: "15–20 minutes",
    reportTime: "Within 24 hours",
    rate: 3000,
    preparation: [
      "Fast for 4 hours if a contrast study is advised; otherwise no fasting is needed.",
      "Carry your prescription, recent kidney function report (if available) and previous scans.",
      "Tell the staff about any contrast allergy, asthma, diabetes medicine or kidney disease.",
    ],
  },
  {
    id: "mri-brain",
    name: "MRI Scan — Brain",
    modality: "MRI",
    description: "Detailed magnetic resonance imaging of the brain for headache, seizures, dizziness and other neurological complaints.",
    duration: "30–45 minutes",
    reportTime: "Within 24–48 hours",
    rate: 5500,
    preparation: [
      "No fasting is required for a plain MRI.",
      "Remove all metal items. Inform the staff about pacemakers, implants, clips or metallic foreign bodies.",
      "Carry your doctor's prescription and previous scans; carry prior imaging films if available.",
    ],
  },
  {
    id: "mri-knee",
    name: "MRI Scan — Knee",
    modality: "MRI",
    description: "Detailed imaging of knee ligaments, cartilage and menisci after injury or persistent pain.",
    duration: "25–35 minutes",
    reportTime: "Within 24–48 hours",
    rate: 6000,
    preparation: [
      "No fasting is required.",
      "Remove all metal items and inform the staff about any implants or metallic foreign bodies.",
      "Carry your doctor's prescription and previous scans.",
    ],
  },
  {
    id: "mammography",
    name: "Digital Mammography",
    modality: "Mammography",
    description: "Low-dose breast X-ray advised for screening or for a specific breast complaint.",
    duration: "20 minutes",
    reportTime: "Within 24 hours",
    rate: 1500,
    preparation: [
      "Do not use deodorant, talcum powder or body lotion on the day of the test.",
      "Schedule during a convenient part of your menstrual cycle if your doctor advises it.",
      "Carry your prescription and previous mammograms.",
    ],
  },
];

/** Equipment list shown on the centre-details module (sample content). */
export const DIAGNOSTIC_EQUIPMENT: string[] = [
  "Digital X-ray unit",
  "Colour Doppler ultrasound with curvilinear and linear probes",
  "16-slice CT scanner",
  "1.5 Tesla MRI system",
  "12-lead ECG and 2D echo machine",
  "Digital mammography unit",
];

/** Plain-language, non-clinical advice shared by diagnostic centres. */
export const DIAGNOSTIC_PREP_GENERAL_NOTES: string[] = [
  "Carry your doctor's prescription, photo ID and any previous scans or reports.",
  "Inform the team before the scan if you are pregnant, may be pregnant, or have kidney disease, asthma, diabetes or a contrast allergy.",
  "These instructions are general sample guidance. Always follow the instructions given by your doctor and the centre's staff.",
];

export function formatRate(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
