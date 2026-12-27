/**
 * MediPresence — local mock data.
 * All content is clearly labelled sample/demo content for demonstration purposes.
 * No backend, database, or real enquiries are involved.
 */

export const SITE = {
  name: "MediPresence",
  tagline: "Digital presence for independent healthcare businesses in India.",
  url: "https://medipresence.example",
};

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Solutions", href: "/solutions" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/contact" },
];

/**
 * Industry cards used on the homepage, solutions page and footer. `route`
 * opens the setup flow at step 1 with the business type remembered, so the
 * visitor only has to choose a state.
 */
export const INDUSTRIES = [
  {
    id: "pharmacy",
    name: "Retail Pharmacy",
    slug: "pharmacy",
    route: "/build?business=pharmacy",
    image: "/assets/industries/pharmacy.jpg",
    imageAlt: "Modern retail pharmacy interior",
    description:
      "A professional website for your pharmacy that makes medicines, operating hours and licence, pharmacist and stock information easy to find online.",
    features: [
      "Medicines & OTC catalogue (enquiry only)",
      "Licence, pharmacist & stock details",
      "Prescription guidance — no uploads",
      "Weekly stock statement (Uttar Pradesh)",
      "Store hours & location",
    ],
  },
  {
    id: "clinic",
    name: "Doctor Clinic",
    slug: "clinic",
    route: "/build?business=clinic",
    image: "/assets/industries/clinic.jpg",
    imageAlt: "Doctor consultation room",
    description:
      "A clean, trustworthy clinic website that helps patients understand your doctors, services and consultation details, and start an appointment enquiry.",
    features: [
      "Doctor profiles & qualifications",
      "Specialities & consultation information",
      "Appointment enquiry form (demo)",
      "Registration & rate list (Maharashtra)",
      "Patient rights & billing (Maharashtra)",
    ],
  },
  {
    id: "laboratory",
    name: "Pathology Laboratory",
    slug: "laboratory",
    route: "/build?business=laboratory",
    image: "/assets/industries/laboratory.jpg",
    imageAlt: "Pathology laboratory setting",
    description:
      "A diagnostic-focused website presenting a searchable test catalogue, health packages, sample collection details and preparation instructions.",
    features: [
      "Test catalogue & descriptions",
      "Health packages",
      "Sample collection & preparation info",
      "Investigation rates",
      "Registration & patient rights (Maharashtra)",
    ],
  },
  {
    id: "diagnostic",
    name: "Diagnostic & Imaging Centre",
    slug: "diagnostic",
    route: "/build?business=diagnostic",
    image: "/assets/industries/diagnostic.jpg",
    imageAlt: "Diagnostic imaging centre",
    description:
      "A professional imaging centre website showcasing scan services, preparation guidance, service rates and centre credentials.",
    features: [
      "Imaging & diagnostic services",
      "Scan information & preparation instructions",
      "Service rates",
      "Centre details & equipment",
      "Radiologist credentials",
    ],
  },
];

export const WHY_FEATURES = [
  {
    title: "Professional online presence",
    body: "A polished, custom-built website that reflects the standard of care your business delivers.",
  },
  {
    title: "Better accessibility",
    body: "Patients and customers can find your services, location and contact details at any time, from any device.",
  },
  {
    title: "Clear business information",
    body: "Services, timings, specialisations and contact channels are presented plainly, with no guesswork.",
  },
  {
    title: "Mobile-friendly experiences",
    body: "Every site is responsive by default, so it works well on phones—the way most people search for healthcare.",
  },
  {
    title: "Easy to maintain",
    body: "Straightforward content structure so your team can keep hours, services and contact details current.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Choose your state",
    body: "Pick Uttar Pradesh or Maharashtra so the website carries the right state-specific information checklist.",
  },
  {
    step: 2,
    title: "Choose your business type",
    body: "Select pharmacy, clinic, pathology lab or diagnostic centre. Each one opens a different website template with only the modules that belong to it.",
  },
  {
    step: 3,
    title: "Preview your website",
    body: "Browse a working preview with a clearly labelled sample business, switch business type or state at any time, and see what is included in the website plan.",
  },
  {
    step: 4,
    title: "Replace samples with verified details",
    body: "Swap the sample content, licence or registration details, rates and photographs for your verified business information before launch.",
  },
];

export const DISCLAIMER =
  "MediPresence is a working product name and a frontend demonstration platform. " +
  "This demo does not claim government approval, legal compliance, or regulatory certification. " +
  "All enquiries submitted here are simulated and are not delivered to any backend.";
