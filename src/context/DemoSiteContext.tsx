import { createContext, useContext } from "react";
import type {
  BusinessTypeDefinition,
  NavItem,
  StateDefinition,
  WebsiteConfiguration,
} from "../config/types";
import type { DemoBusiness } from "../data/demoBusinesses/types";
import type { PRODUCTS, CATEGORIES } from "../data/pharmacy";
import type {
  ClinicService,
  DiagnosticService,
  LabPackage,
  LabTest,
} from "../data/demoBusinesses/catalogues";

// ---------------------------------------------------------------------------
// Optional owner-preview extensions. Demo routes leave all of these undefined
// and keep rendering the fictional sample business exactly as before.
// ---------------------------------------------------------------------------

export type PharmacyProduct = (typeof PRODUCTS)[number];
export type PharmacyCategory = (typeof CATEGORIES)[number];

export interface ClinicRateRow {
  name: string;
  rate: number;
  note: string;
}

export interface SiteCatalogues {
  pharmacy?: { products: PharmacyProduct[]; categories: PharmacyCategory[] };
  clinic?: { services: ClinicService[]; rateList: ClinicRateRow[] };
  laboratory?: { tests: LabTest[]; packages: LabPackage[] };
  diagnostic?: { services: DiagnosticService[]; prepNotes: string[] };
}

/**
 * Sections that may be filled with clearly-labelled sample content when an
 * owner has not entered their own data yet. Demo routes treat every section as
 * sample; the owner preview lists only the sections still using sample data.
 */
export type SampleSection =
  | "hero"
  | "about"
  | "contact"
  | "practitioners"
  | "services"
  | "rates"
  | "tests"
  | "packages"
  | "products"
  | "stock"
  | "licence"
  | "pharmacist"
  | "registration"
  | "patientRights"
  | "centre"
  | "imaging"
  | "sampleCollection"
  | "consultation"
  | "appointment";

export interface PreviewBranding {
  logoDataUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface DemoSiteValue {
  config: WebsiteConfiguration;
  business: DemoBusiness;
  state: StateDefinition;
  businessType: BusinessTypeDefinition;
  /** Root path of the current demo, e.g. "/demo/up/pharmacy". */
  basePath: string;
  /** Canonical demo path for this state + business type. */
  previewPath: string;
  /** Plan / checklist page path. */
  planPath: string;
  /** Step 2 path: choose a different business type in the same state. */
  changeBusinessPath: string;
  /** Step 1 path: choose a different state. */
  changeStatePath: string;
  navItems: NavItem[];
  footerInfoItems: NavItem[];
  /** True only when rendering the owner's customised website preview. */
  isOwnerPreview?: boolean;
  /** Sections still backed by sample content in an owner preview. */
  sampleSections?: SampleSection[];
  /** Logo / brand colours supplied by the owner in the onboarding flow. */
  previewBranding?: PreviewBranding;
  /** Owner-entered catalogues that replace the sample catalogues in preview. */
  catalogues?: SiteCatalogues;
  /** Onboarding edit path shown in the preview bar. */
  editPath?: string;
  /** Dashboard path shown in the preview bar. */
  dashboardPath?: string;
}

/**
 * Demo routes always render sample content. In an owner preview only the
 * sections listed in `sampleSections` are sample content — everything else was
 * entered by the owner in this session.
 */
export function isSampleSection(value: DemoSiteValue, section: SampleSection): boolean {
  if (!value.isOwnerPreview) return true;
  return (value.sampleSections ?? []).includes(section);
}

export const DemoSiteContext = createContext<DemoSiteValue | undefined>(undefined);

export function useDemoSite(): DemoSiteValue {
  const value = useContext(DemoSiteContext);
  if (!value) {
    throw new Error("useDemoSite must be used inside <DemoSiteProvider>");
  }
  return value;
}
