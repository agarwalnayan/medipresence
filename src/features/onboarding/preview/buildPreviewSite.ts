import type { WebsiteConfiguration } from "../../../config/types";
import { getStateByCode } from "../../../config/states";
import { BUSINESS_TYPE_BY_ID } from "../../../config/businessTypes";
import { getFooterInfoItems, getNavItems } from "../../../config/navigation";
import { getDemoBusinessById } from "../../../data/demoBusinesses";
import type {
  DemoBusiness,
  DemoConsultation,
  DemoLicence,
  DemoPatientRights,
  DemoPharmacist,
  DemoPractitioner,
  DemoRegistration,
  DemoSampleCollection,
  DemoStockSnapshot,
} from "../../../data/demoBusinesses/types";
import type {
  SiteCatalogues,
  DemoSiteValue,
  PharmacyCategory,
  PharmacyProduct,
} from "../../../context/DemoSiteContext";
import {
  LAB_TEST_CATEGORIES as ONBOARDING_LAB_CATEGORIES,
  PHARMACY_CATEGORIES,
} from "../model/project";
import { parseAmount, toCommaList, toLines } from "../validation/completion";
import type { WebsiteProject } from "../model/types";

/** Existing local asset used when an owner product has no photograph. */
const GENERIC_PHARMACY_IMAGE = "/assets/industries/pharmacy.jpg";

const SAMPLE_PLACEHOLDER = "Not added yet — add this in the Branding & content step.";

function initialsFrom(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "MP";
  return words
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

function splitAddress(address: string, fallbackLine1: string, fallbackLine2: string) {
  const lines = toLines(address);
  if (lines.length === 0) return { addressLine1: fallbackLine1, addressLine2: fallbackLine2 };
  return {
    addressLine1: lines[0],
    addressLine2: lines.slice(1).join(", "),
  };
}

function parseHours(value: string): { days: string; time: string }[] | undefined {
  const lines = toLines(value);
  if (lines.length === 0) return undefined;
  return lines.map((line) => {
    const separator = line.search(/[:\-–—]/);
    if (separator <= 0) return { days: line, time: "" };
    return {
      days: line.slice(0, separator).trim(),
      time: line.slice(separator + 1).trim(),
    };
  });
}



function buildLicence(project: WebsiteProject, sample: DemoBusiness): { licence: DemoLicence | undefined; isSample: boolean } {
  const input = project.businessContent.licence;
  const any = [input.licenceNumber, input.licenceHolderName, input.licensedPremises, input.issuingAuthority].some(
    (value) => value.trim().length > 0,
  );
  if (!any) return { licence: sample.licence, isSample: true };
  return {
    licence: {
      licenceNumber: input.licenceNumber.trim() || SAMPLE_PLACEHOLDER,
      licenceHolderName: input.licenceHolderName.trim() || SAMPLE_PLACEHOLDER,
      licensedPremises: input.licensedPremises.trim() || SAMPLE_PLACEHOLDER,
      issuingAuthority: input.issuingAuthority.trim() || "Not provided",
    },
    isSample: false,
  };
}

function buildPharmacist(project: WebsiteProject, sample: DemoBusiness): { pharmacist: DemoPharmacist | undefined; isSample: boolean } {
  const input = project.businessContent.pharmacist;
  const any = [
    input.name,
    input.registrationNumber,
    input.qualification,
    input.council,
    input.timings,
    input.photoDataUrl,
  ].some((value) => value.trim().length > 0);
  if (!any) return { pharmacist: sample.pharmacist, isSample: true };
  return {
    pharmacist: {
      name: input.name.trim() || SAMPLE_PLACEHOLDER,
      registrationNumber: input.registrationNumber.trim() || SAMPLE_PLACEHOLDER,
      qualification: input.qualification.trim() || "Not provided",
      council: input.council.trim() || "Not provided",
      timings: input.timings.trim() || "Not provided",
      photoNote: input.photoDataUrl
        ? `Photograph supplied by the business for this preview (${input.photoFileName || "local file"}). Published only with the pharmacist's consent.`
        : "No photograph added yet. Upload a photograph only with the pharmacist's consent.",
      photo: input.photoDataUrl || undefined,
    },
    isSample: false,
  };
}

function buildPharmacyCatalogue(project: WebsiteProject, businessName: string): SiteCatalogues["pharmacy"] | undefined {
  const ownerProducts = project.businessContent.products;
  if (ownerProducts.length === 0) return undefined;

  const products: PharmacyProduct[] = ownerProducts.map((entry, index) => {
    const price = parseAmount(entry.price) ?? 0;
    const mrp = parseAmount(entry.mrp);
    const inStock = entry.stockStatus !== "unavailable";
    return {
      id: `owner-${index + 1}`,
      name: entry.name.trim(),
      brand: entry.brand.trim() || "Listed by the store",
      category: entry.category,
      price,
      mrp: mrp !== null && mrp >= price ? mrp : price,
      pack: entry.pack.trim(),
      availability: inStock ? "in-stock" : "out-of-stock",
      prescription: entry.prescription,
      image: GENERIC_PHARMACY_IMAGE,
      imageAlt: `${entry.name.trim()} listed at ${businessName} — no product photograph added`,
      shortDescription: `${entry.name.trim()} is listed by ${businessName}. Ask at the counter for dosage, suitability and usage advice.`,
      inStock,
    } as PharmacyProduct;
  });

  const categories: PharmacyCategory[] = [
    { id: "all", name: "All categories", productCount: 0 },
    ...PHARMACY_CATEGORIES.map((category) => ({
      id: category.id,
      name: category.name,
      productCount: products.filter((product) => product.category === category.id).length,
    })),
  ];

  return { products, categories };
}

function buildStockSnapshot(project: WebsiteProject, products: PharmacyProduct[] | undefined): DemoStockSnapshot | undefined {
  if (!products || products.length === 0) return undefined;
  const ownerProducts = project.businessContent.products;
  const schedule = project.businessContent.operations.updateSchedule.trim();
  return {
    weekLabel: "Current stock list (entered in this demo session)",
    updatedOn: "Added in this browser session — not a live stock feed",
    nextUpdateDue: schedule ? `Refresh schedule: ${schedule}` : "Refresh this list whenever availability changes",
    entries: products.map((product, index) => {
      const entry = ownerProducts[index];
      return {
        productId: product.id,
        status: entry.stockStatus,
        note: entry.stockNote.trim() || undefined,
      };
    }),
  };
}

function buildPractitioners(project: WebsiteProject, sample: DemoBusiness): { practitioners: DemoPractitioner[]; isSample: boolean } {
  const owner = project.businessContent.practitioners;
  if (owner.length === 0) {
    return { practitioners: sample.practitioners ?? [], isSample: true };
  }
  return {
    practitioners: owner.map((person) => ({
      name: person.name.trim(),
      role: person.role.trim(),
      qualification: person.qualification.trim(),
      registrationNumber: person.registrationNumber.trim(),
      council: person.council.trim() || "Not provided",
      specialities: toCommaList(person.specialities),
    })),
    isSample: false,
  };
}

function buildConsultation(project: WebsiteProject, sample: DemoBusiness): { consultation: DemoConsultation | undefined; isSample: boolean } {
  const input = project.businessContent.consultation;
  const any = [input.timings, input.fee, input.bookingNote, input.bringAlong].some((value) => value.trim().length > 0);
  if (!any) return { consultation: sample.consultation, isSample: true };
  return {
    consultation: {
      timings: input.timings.trim() || "Call the clinic to confirm consultation timings.",
      fee: input.fee.trim() || "Ask at reception for current consultation fees.",
      bookingNote:
        input.bookingNote.trim() ||
        "Call the clinic to confirm a slot. Enquiry forms on this website are demonstrations and do not send anything.",
      bringAlong: toLines(input.bringAlong),
      telemedicineNote: "",
    },
    isSample: false,
  };
}

function buildSampleCollection(
  project: WebsiteProject,
  sample: DemoBusiness,
): { sampleCollection: DemoSampleCollection | undefined; isSample: boolean } {
  const input = project.businessContent.sampleCollection;
  const any = [input.intro, input.homeCollectionNote, input.reportDelivery].some((value) => value.trim().length > 0) || input.homeCollectionAvailable;
  if (!any) return { sampleCollection: sample.sampleCollection, isSample: true };
  const items: { title: string; body: string }[] = [];
  if (input.intro.trim()) items.push({ title: "At the laboratory", body: input.intro.trim() });
  items.push({
    title: "Home sample collection",
    body: input.homeCollectionAvailable
      ? input.homeCollectionNote.trim() || "Home collection is available. Call the laboratory to request a visit."
      : "Home sample collection is not offered. Samples are collected at the laboratory counter.",
  });
  if (input.reportDelivery.trim()) items.push({ title: "Reports", body: input.reportDelivery.trim() });
  return {
    sampleCollection: {
      intro:
        input.intro.trim() ||
        `How samples are collected at ${project.businessInformation.businessName.trim() || "this laboratory"}.`,
      items,
    },
    isSample: false,
  };
}

function buildRegistration(project: WebsiteProject, sample: DemoBusiness): { registration: DemoRegistration | undefined; isSample: boolean } {
  const input = project.businessContent.registration;
  const any = [input.number, input.authority, input.validUntil].some((value) => value.trim().length > 0);
  if (!any) return { registration: sample.registration, isSample: true };
  return {
    registration: {
      number: input.number.trim() || SAMPLE_PLACEHOLDER,
      authority: input.authority.trim() || SAMPLE_PLACEHOLDER,
      validUntil: input.validUntil.trim() || "Not provided",
    },
    isSample: false,
  };
}

function buildPatientRights(project: WebsiteProject, sample: DemoBusiness): { patientRights: DemoPatientRights | undefined; isSample: boolean } {
  const input = project.businessContent.patientRights;
  const any = [input.rights, input.billing, input.grievance].some((value) => value.trim().length > 0);
  if (!any) return { patientRights: sample.patientRights, isSample: true };
  return {
    patientRights: {
      intro: "Patient rights and billing information entered by the establishment for this preview.",
      rights: toLines(input.rights),
      billing: toLines(input.billing),
      grievance: input.grievance.trim() || "Contact the establishment reception for complaints and feedback.",
    },
    isSample: false,
  };
}

function buildCentreDetails(project: WebsiteProject, sample: DemoBusiness) {
  const input = project.businessContent.centre;
  const any = [input.intro, input.equipment, input.accreditations].some((value) => value.trim().length > 0);
  if (!any) return { centreDetails: sample.centreDetails, isSample: true };
  return {
    centreDetails: {
      intro: input.intro.trim() || "About this diagnostic centre.",
      equipment: toLines(input.equipment),
      credentials: toLines(input.accreditations).map((line) => {
        const separator = line.search(/[:\-–—]/);
        const label = separator > 0 ? line.slice(0, separator).trim() : "Registration / accreditation";
        const value = separator > 0 ? line.slice(separator + 1).trim() : line;
        return {
          label,
          value,
          note: "Provided by the centre in this demo session. Verify it before publishing.",
        };
      }),
    },
    isSample: false,
  };
}

function buildClinicCatalogues(project: WebsiteProject): SiteCatalogues["clinic"] | undefined {
  const services = project.businessContent.services;
  const rates = project.businessContent.rates;
  if (services.length === 0 && rates.length === 0) return undefined;
  return {
    services: services.map((service, index) => ({
      id: `owner-service-${index + 1}`,
      name: service.name.trim(),
      description: service.description.trim(),
      duration: service.duration.trim(),
      rate: parseAmount(service.rate) ?? 0,
    })),
    rateList: rates.map((rate) => ({
      name: rate.name.trim(),
      rate: parseAmount(rate.rate) ?? 0,
      note: rate.note.trim(),
    })),
  };
}

function asLabCategory(value: string): (typeof ONBOARDING_LAB_CATEGORIES)[number] {
  return (ONBOARDING_LAB_CATEGORIES as readonly string[]).includes(value)
    ? (value as (typeof ONBOARDING_LAB_CATEGORIES)[number])
    : "Biochemistry";
}

function buildLabCatalogues(project: WebsiteProject): SiteCatalogues["laboratory"] | undefined {
  const tests = project.businessContent.tests;
  const packages = project.businessContent.packages;
  if (tests.length === 0 && packages.length === 0) return undefined;
  return {
    tests: tests.map((test, index) => ({
      id: `owner-test-${index + 1}`,
      name: test.name.trim(),
      category: asLabCategory(test.category),
      description: test.description.trim() || `${test.name.trim()} — sample: ${test.sampleType.trim()}.`,
      sampleType: test.sampleType.trim(),
      reportTime: test.reportTime.trim(),
      preparation: test.preparation.trim(),
      rate: parseAmount(test.rate) ?? 0,
    })),
    packages: packages.map((pack, index) => {
      const rate = parseAmount(pack.rate) ?? 0;
      const strike = parseAmount(pack.strikeRate);
      return {
        id: `owner-package-${index + 1}`,
        name: pack.name.trim(),
        description: pack.description.trim(),
        includes: toCommaList(pack.includes),
        rate,
        strikeRate: strike !== null && strike > rate ? strike : 0,
        preparation: pack.preparation.trim(),
      };
    }),
  };
}

function buildDiagnosticCatalogues(
  project: WebsiteProject,
  sample: DemoBusiness,
): { catalogues: SiteCatalogues["diagnostic"] | undefined; imagingIsSample: boolean } {
  const services = project.businessContent.imagingServices;
  const notes = toLines(project.businessContent.diagnosticPrepNotes);
  if (services.length === 0 && notes.length === 0) {
    return {
      catalogues: sample.businessType === "diagnostic" ? undefined : undefined,
      imagingIsSample: true,
    };
  }
  if (services.length === 0) {
    // Only general notes were entered: per-scan services stay sample content.
    return { catalogues: { services: [], prepNotes: notes }, imagingIsSample: true };
  }
  return {
    catalogues: {
      services: services.map((service, index) => ({
        id: `owner-imaging-${index + 1}`,
        name: service.name.trim(),
        modality: service.modality.trim(),
        description: service.description.trim(),
        duration: service.duration.trim(),
        reportTime: service.reportTime.trim(),
        rate: parseAmount(service.rate) ?? 0,
        preparation: toLines(service.preparation),
        note: service.note.trim() || undefined,
      })),
      prepNotes: notes,
    },
    imagingIsSample: false,
  };
}

/**
 * Adapts the owner's in-memory project to the existing `DemoSiteValue` shape so
 * the eight existing templates, layouts and pharmacy pages render the owner's
 * data without any demo-route changes. Any section the owner has not filled
 * keeps the fictional sample value and is listed in `sampleSections`, which the
 * templates use to keep sample notices visible only where they are true.
 */
export function buildPreviewSite(
  project: WebsiteProject,
  config: WebsiteConfiguration,
  basePath: string,
  editPath: string,
): DemoSiteValue {
  const state = getStateByCode(config.state);
  const businessType = BUSINESS_TYPE_BY_ID[config.businessType];
  const sample = getDemoBusinessById(config.demoBusinessId);
  const info = project.businessInformation;
  const content = project.content;
  const type = config.businessType;

  // The preview configuration points at the preview base path so every link in
  // the existing navbar, footer and pharmacy pages stays inside the preview.
  const previewConfig: WebsiteConfiguration = { ...config, path: basePath };
  const previewPath = `${basePath}`;

  const ownerName = info.businessName.trim();
  const name = ownerName || sample.name;
  const tagline = info.tagline.trim() || `${businessType.name} in ${state.name}`;
  const address = splitAddress(info.address, sample.addressLine1, sample.addressLine2);
  const phone = info.phone.trim() || sample.phone;
  const email = info.email.trim() || sample.email;
  const hours = parseHours(info.openingHours) ?? sample.hours;
  const contactIsSample =
    !info.address.trim() || !info.phone.trim() || !info.email.trim() || !info.openingHours.trim();

  const ownerAbout = content.description.trim();
  const aboutIsSample = ownerAbout.length === 0;
  const ownerHero = content.heroHeading.trim() || content.heroDescription.trim() || ownerAbout;
  const heroIsSample = ownerHero.length === 0;

  const sampleSections: DemoSiteValue["sampleSections"] = [];
  const mark = (section: NonNullable<DemoSiteValue["sampleSections"]>[number], isSample: boolean) => {
    if (isSample) sampleSections.push(section);
  };

  mark("hero", heroIsSample);
  mark("about", aboutIsSample);
  mark("contact", contactIsSample);

  const business: DemoBusiness = {
    ...sample,
    id: project.id,
    state: config.state,
    businessType: type,
    name,
    initials: initialsFrom(name),
    tagline,
    established: aboutIsSample ? sample.established : "",
    about: aboutIsSample ? sample.about : [ownerAbout],
    addressLine1: address.addressLine1,
    addressLine2: address.addressLine2,
    stateName: state.name,
    phone,
    whatsapp: info.whatsapp.trim() || phone,
    email,
    hours,
    disclaimer:
      "This website preview was configured in the MediPresence frontend demo from information entered in this browser tab. It has not been published, checked for legal compliance or approved by any authority." +
      (sampleSections.length > 0
        ? " Sections marked as sample use fictional demonstration content and must be replaced before publishing."
        : ""),
    heroImage: sample.heroImage,
    heroImageAlt: heroIsSample
      ? sample.heroImageAlt
      : `${name} — sample cover photograph; replace it before publishing`,
    heroEyebrow: heroIsSample ? sample.heroEyebrow : `${state.name} · ${businessType.name}`,
    heroHeading: heroIsSample ? sample.heroHeading : content.heroHeading.trim() || `Welcome to ${name}`,
    heroSubheading: heroIsSample
      ? sample.heroSubheading
      : content.heroDescription.trim() || ownerAbout || `${name} — ${tagline}.`,
    trustPoints: heroIsSample ? sample.trustPoints : [],
    licence: sample.licence,
    pharmacist: sample.pharmacist,
    stock: sample.stock,
    registration: sample.registration,
    practitioners: sample.practitioners,
    consultation: sample.consultation,
    sampleCollection: sample.sampleCollection,
    centreDetails: sample.centreDetails,
    patientRights: sample.patientRights,
  };

  let catalogues: SiteCatalogues | undefined;

  if (type === "pharmacy") {
    const licence = buildLicence(project, sample);
    business.licence = licence.licence;
    mark("licence", licence.isSample);

    const pharmacist = buildPharmacist(project, sample);
    business.pharmacist = pharmacist.pharmacist;
    mark("pharmacist", pharmacist.isSample);

    const pharmacyCatalogue = buildPharmacyCatalogue(project, name);
    const snapshot = buildStockSnapshot(project, pharmacyCatalogue?.products);
    if (pharmacyCatalogue && snapshot) {
      catalogues = { pharmacy: pharmacyCatalogue };
      business.stock = snapshot;
      mark("products", false);
      mark("stock", false);
    } else {
      business.stock = sample.stock;
      mark("products", true);
      mark("stock", true);
    }
  }

  if (type === "clinic") {
    const practitioners = buildPractitioners(project, sample);
    business.practitioners = practitioners.practitioners;
    mark("practitioners", practitioners.isSample);

    const consultation = buildConsultation(project, sample);
    business.consultation = consultation.consultation;
    mark("consultation", consultation.isSample);

    const clinicCatalogue = buildClinicCatalogues(project);
    if (clinicCatalogue) {
      catalogues = { ...(catalogues ?? {}), clinic: clinicCatalogue };
      mark("services", project.businessContent.services.length === 0);
      mark("rates", project.businessContent.rates.length === 0);
    } else {
      mark("services", true);
      mark("rates", true);
    }
  }

  if (type === "laboratory") {
    const practitioners = buildPractitioners(project, sample);
    business.practitioners = practitioners.practitioners;
    mark("practitioners", practitioners.isSample);

    const collection = buildSampleCollection(project, sample);
    business.sampleCollection = collection.sampleCollection;
    mark("sampleCollection", collection.isSample);

    const labCatalogue = buildLabCatalogues(project);
    if (labCatalogue) {
      catalogues = { ...(catalogues ?? {}), laboratory: labCatalogue };
      mark("tests", project.businessContent.tests.length === 0);
      mark("packages", project.businessContent.packages.length === 0);
      mark("rates", project.businessContent.tests.length === 0 || project.businessContent.packages.length === 0);
    } else {
      mark("tests", true);
      mark("packages", true);
      mark("rates", true);
    }
  }

  if (type === "diagnostic") {
    const practitioners = buildPractitioners(project, sample);
    business.practitioners = practitioners.practitioners;
    mark("practitioners", practitioners.isSample);

    const centre = buildCentreDetails(project, sample);
    business.centreDetails = centre.centreDetails;
    mark("centre", centre.isSample);

    const diagnostic = buildDiagnosticCatalogues(project, sample);
    if (diagnostic.catalogues) {
      catalogues = { ...(catalogues ?? {}), diagnostic: diagnostic.catalogues };
    }
    mark("imaging", diagnostic.imagingIsSample);
    mark("rates", diagnostic.imagingIsSample);
  }

  if (type !== "pharmacy") {
    const registration = buildRegistration(project, sample);
    business.registration = registration.registration;
    mark("registration", registration.isSample);

    const patientRights = buildPatientRights(project, sample);
    business.patientRights = patientRights.patientRights;
    mark("patientRights", patientRights.isSample);
  }

  return {
    config: previewConfig,
    business,
    state,
    businessType,
    basePath,
    previewPath,
    planPath: `/plan/${state.slug}/${type}`,
    changeBusinessPath: `/build/${state.slug}`,
    changeStatePath: "/build",
    navItems: getNavItems(previewConfig, state.slug),
    footerInfoItems: getFooterInfoItems(previewConfig, state.slug),
    isOwnerPreview: true,
    sampleSections,
    previewBranding: {
      logoDataUrl: project.branding.logoDataUrl || undefined,
      primaryColor: project.branding.primaryColor,
      secondaryColor: project.branding.secondaryColor,
    },
    catalogues,
    editPath,
    dashboardPath: "/dashboard",
  };
}
