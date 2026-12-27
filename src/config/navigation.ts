import type {
  BusinessTypeId,
  ModuleId,
  NavItem,
  WebsiteConfiguration,
} from "./types";
import { MODULE_DEFINITIONS } from "./modules";

/**
 * Pharmacy modules are dedicated pages inside the pharmacy demo. The values
 * below are the path segments appended to `/demo/:state/pharmacy/`.
 */
export const PHARMACY_MODULE_ROUTES: Partial<Record<ModuleId, string>> = {
  about: "about",
  catalogue: "catalogue",
  "prescription-info": "prescription",
  "stock-visibility": "stock",
  "weekly-stock": "weekly-stock",
  "licence-details": "licence-details",
  "pharmacist-details": "pharmacist-details",
};

/** Primary navigation labels per business type, in display order. */
const PRIMARY_NAV_MODULES: Record<BusinessTypeId, ModuleId[]> = {
  pharmacy: [
    "home",
    "catalogue",
    "prescription-info",
    "stock-visibility",
    "weekly-stock",
    "about",
  ],
  clinic: [
    "about",
    "doctor-profiles",
    "specialities",
    "consultation-info",
    "appointment-enquiry",
    "contact",
  ],
  laboratory: [
    "about",
    "test-catalogue",
    "packages",
    "sample-collection",
    "test-preparation",
    "contact",
  ],
  diagnostic: [
    "about",
    "imaging-services",
    "scan-info",
    "preparation-instructions",
    "service-rates",
    "contact",
  ],
};

/** Short navigation labels where the module label is too long for a navbar. */
const NAV_LABEL_OVERRIDES: Partial<Record<ModuleId, string>> = {
  catalogue: "Medicines",
  "prescription-info": "Prescription",
  "stock-visibility": "Stock",
  "weekly-stock": "Weekly Stock",
  about: "About & Contact",
  "doctor-profiles": "Doctors",
  specialities: "Services",
  "consultation-info": "Consultation",
  "appointment-enquiry": "Appointment",
  contact: "Contact",
  "imaging-services": "Services",
  "scan-info": "Scan Info",
  "preparation-instructions": "Preparation",
  "service-rates": "Rates",
  "test-catalogue": "Tests",
  packages: "Packages",
  "sample-collection": "Collection",
  "test-preparation": "Preparation",
};

/** Returns the router path (pharmacy) or in-page anchor (other templates) of an enabled module. */
export function moduleHref(
  config: WebsiteConfiguration,
  moduleId: ModuleId,
  _stateSlug?: string,
): string {
  if (moduleId === "home" || moduleId === "contact") {
    return config.businessType === "pharmacy" ? config.path : "#contact";
  }
  if (config.businessType === "pharmacy") {
    const segment = PHARMACY_MODULE_ROUTES[moduleId];
    return segment ? `${config.path}/${segment}` : config.path;
  }
  return `#${moduleId}`;
}

/** Primary navbar items for a configuration. Only enabled modules are returned. */
export function getNavItems(config: WebsiteConfiguration, _stateSlug?: string): NavItem[] {
  const allowed = PRIMARY_NAV_MODULES[config.businessType].filter((id) =>
    config.modules.includes(id),
  );

  return allowed.map((moduleId) => {
    const href =
      config.businessType === "pharmacy"
        ? moduleId === "home"
          ? config.path
          : `${config.path}/${PHARMACY_MODULE_ROUTES[moduleId] ?? ""}`
        : moduleId === "contact"
          ? "#contact"
          : moduleId === "about" && config.modules.includes("home")
            ? "#about"
            : `#${moduleId}`;
    return {
      label: NAV_LABEL_OVERRIDES[moduleId] ?? MODULE_DEFINITIONS[moduleId].label,
      to: href,
      moduleId,
    };
  });
}

/**
 * Secondary links shown in the footer "Information" column: every enabled
 * section/page module that is not already in the primary navbar (except the
 * pharmacy home and cart pages).
 */
export function getFooterInfoItems(
  config: WebsiteConfiguration,
  stateSlug: string,
): NavItem[] {
  const primary = new Set(getNavItems(config, stateSlug).map((item) => item.moduleId));
  const excluded: ModuleId[] = [
    "home",
    "contact",
    "catalogue",
    "prescription-info",
    "product-info",
    "website-updates",
  ];

  return config.modules
    .filter((id) => !primary.has(id) && !excluded.includes(id))
    .filter((id) => {
      const definition = MODULE_DEFINITIONS[id];
      if (config.businessType === "pharmacy") return definition.kind === "page";
      return definition.kind === "section";
    })
    .map((moduleId) => ({
      label: MODULE_DEFINITIONS[moduleId].label,
      to: moduleHref(config, moduleId, stateSlug),
      moduleId,
    }));
}

/** All enabled modules that are not reachable from the main navbar or footer info list. */
export function getUpdateNoticeEnabled(config: WebsiteConfiguration): boolean {
  return config.modules.includes("website-updates");
}
