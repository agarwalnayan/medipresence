import type { BusinessTypeDefinition, BusinessTypeId } from "./types";

/** Business types supported under each state. */
export const BUSINESS_TYPES: BusinessTypeDefinition[] = [
  {
    id: "pharmacy",
    slug: "pharmacy",
    name: "Pharmacy",
    tagline: "Retail medical store",
    description:
      "A neighbourhood medical store website with a product catalogue, stock details, pharmacist information and licence disclosures.",
    image: "/assets/industries/pharmacy.jpg",
    imageAlt: "Pharmacist handing a medicine pack to a customer at a pharmacy counter",
    heroCtaLabel: "Browse medicines",
  },
  {
    id: "clinic",
    slug: "clinic",
    name: "Clinic",
    tagline: "Doctor or medical practice",
    description:
      "A clinic website with doctor profiles, qualifications, specialities, consultation information and appointment enquiries.",
    image: "/assets/industries/clinic.jpg",
    imageAlt: "Doctor speaking with a patient in a bright consultation room",
    heroCtaLabel: "View specialities",
  },
  {
    id: "laboratory",
    slug: "laboratory",
    name: "Pathology Lab",
    tagline: "Laboratory and testing",
    description:
      "A pathology lab website with a test catalogue, health packages, sample collection details, preparation instructions and rates.",
    image: "/assets/industries/laboratory.jpg",
    imageAlt: "Laboratory technician examining samples under a microscope",
    heroCtaLabel: "View tests & packages",
  },
  {
    id: "diagnostic",
    slug: "diagnostic",
    name: "Diagnostic Centre",
    tagline: "Imaging and diagnostic services",
    description:
      "A diagnostic centre website with imaging services, scan information, preparation instructions, service rates and centre credentials.",
    image: "/assets/industries/diagnostic.jpg",
    imageAlt: "MRI scanner in a hospital examination room",
    heroCtaLabel: "View imaging services",
  },
];

export const BUSINESS_TYPE_BY_ID: Record<BusinessTypeId, BusinessTypeDefinition> =
  Object.fromEntries(BUSINESS_TYPES.map((type) => [type.id, type])) as Record<
    BusinessTypeId,
    BusinessTypeDefinition
  >;

export function isBusinessTypeId(value: string | null | undefined): value is BusinessTypeId {
  return BUSINESS_TYPES.some((type) => type.id === value);
}

export function isStateSlugOrCode(value: string | null | undefined): boolean {
  if (!value) return false;
  const normalised = value.toLowerCase();
  return ["up", "mh", "uttar-pradesh", "maharashtra"].includes(normalised);
}
