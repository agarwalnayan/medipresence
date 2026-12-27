import type { WebsiteConfiguration } from "../../../config/types";
import { ONBOARDING_FIELDS, isFieldVisible } from "../config/fields";
import { requiredOnboardingKeys } from "../config/infoFields";
import { isValidHexColor } from "../model/colors";
import type { WebsiteProject } from "../model/types";
import { parseAmount } from "./completion";
import type { FieldErrors } from "./validators";

export interface DetailsValidationResult {
  /** Field-level errors keyed by onboarding field key. */
  errors: FieldErrors;
  /** Row-level messages keyed by list field key. */
  rowErrors: Record<string, string[]>;
  /** Total number of error messages (field errors + row messages). */
  count: number;
}

function getByPath(project: WebsiteProject, path: string): unknown {
  return path.split(".").reduce<unknown>((current, segment) => {
    if (current && typeof current === "object") {
      return (current as Record<string, unknown>)[segment];
    }
    return undefined;
  }, project);
}

function isBlank(value: unknown): boolean {
  return typeof value !== "string" || value.trim().length === 0;
}

function isAmount(value: string): boolean {
  return parseAmount(value) !== null;
}

interface RowRule {
  label: string;
  value: string | number | boolean | string[];
  required?: boolean;
  amount?: boolean;
}

function rowRuleFor(listKey: string, row: Record<string, unknown>): RowRule[] {
  switch (listKey) {
    case "businessContent.products":
      return [
        { label: "Product name", value: String(row.name ?? "") },
        { label: "Pack size", value: String(row.pack ?? "") },
        { label: "Price", value: String(row.price ?? ""), amount: true },
      ];
    case "businessContent.practitioners":
      return [
        { label: "Practitioner name", value: String(row.name ?? "") },
        { label: "Role or speciality", value: String(row.role ?? "") },
        { label: "Qualification", value: String(row.qualification ?? "") },
        { label: "Registration number", value: String(row.registrationNumber ?? "") },
      ];
    case "businessContent.services":
      return [
        { label: "Service name", value: String(row.name ?? "") },
        { label: "Description", value: String(row.description ?? "") },
        { label: "Typical duration", value: String(row.duration ?? "") },
      ];
    case "businessContent.rates":
      return [
        { label: "Service name", value: String(row.name ?? "") },
        { label: "Rate", value: String(row.rate ?? ""), amount: true },
      ];
    case "businessContent.tests":
      return [
        { label: "Test name", value: String(row.name ?? "") },
        { label: "Category", value: String(row.category ?? "") },
        { label: "Sample needed", value: String(row.sampleType ?? "") },
        { label: "Report time", value: String(row.reportTime ?? "") },
        { label: "Preparation instructions", value: String(row.preparation ?? "") },
        { label: "Rate", value: String(row.rate ?? ""), amount: true },
      ];
    case "businessContent.packages":
      return [
        { label: "Package name", value: String(row.name ?? "") },
        { label: "Tests included", value: String(row.includes ?? "") },
        { label: "Package rate", value: String(row.rate ?? ""), amount: true },
      ];
    case "businessContent.imagingServices":
      return [
        { label: "Service name", value: String(row.name ?? "") },
        { label: "Modality", value: String(row.modality ?? "") },
        { label: "Description", value: String(row.description ?? "") },
        { label: "Duration", value: String(row.duration ?? "") },
        { label: "Report time", value: String(row.reportTime ?? "") },
        { label: "Rate", value: String(row.rate ?? ""), amount: true },
        { label: "Preparation instructions", value: String(row.preparation ?? "") },
      ];
    default:
      return [];
  }
}

/**
 * Validates the "Branding & content" step against the requirements matrix.
 * Only fields and sections visible for the active configuration are checked,
 * so owners are never blocked by a field for another state or business type.
 */
export function validateDetailsStep(
  project: WebsiteProject,
  config: WebsiteConfiguration,
): DetailsValidationResult {
  const requiredKeys = requiredOnboardingKeys(config);
  const errors: FieldErrors = {};
  const rowErrors: Record<string, string[]> = {};

  const visibleFields = ONBOARDING_FIELDS.filter(
    (field) => field.step === "details" && isFieldVisible(field, config),
  );

  for (const field of visibleFields) {
    const raw = getByPath(project, field.key);
    const required = requiredKeys.has(field.key);

    if (field.kind === "list") {
      const rows = Array.isArray(raw) ? (raw as Record<string, unknown>[]) : [];
      if (rows.length === 0) {
        if (required) {
          errors[field.key] = `Add at least one entry in “${field.label}”. This information is required for ${config.state === "MH" ? "Maharashtra" : "Uttar Pradesh"}.`;
        }
        continue;
      }
      const perRow = rows.flatMap((row, index) => {
        const rules = rowRuleFor(field.key, row);
        const issues: string[] = [];
        for (const rule of rules) {
          if (rule.required === false) continue;
          const value = rule.value;
          if (Array.isArray(value)) {
            if (value.length === 0) issues.push(`add ${rule.label.toLowerCase()}`);
            continue;
          }
          if (typeof value === "boolean") continue;
          if (rule.amount) {
            if (isBlank(value) || !isAmount(String(value))) {
              issues.push(`enter a valid ${rule.label.toLowerCase()} (numbers only)`);
            }
            continue;
          }
          if (isBlank(value)) issues.push(`enter ${rule.label.toLowerCase()}`);
        }
        return issues.length > 0 ? [`Row ${index + 1}: ${issues.join("; ")}.`] : [];
      });
      if (perRow.length > 0) rowErrors[field.key] = perRow;
      continue;
    }

    const value = typeof raw === "string" ? raw : "";
    if (required && isBlank(value)) {
      errors[field.key] = `Enter ${field.label.toLowerCase()}.`;
      continue;
    }
    if (isBlank(value)) continue;

    if (field.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
      errors[field.key] = "Enter a valid email address, for example name@business.in.";
    }
    if (field.kind === "url" && !/^https?:\/\/\S+$/i.test(value.trim())) {
      errors[field.key] = "Enter a full web address starting with https://";
    }
    if (field.kind === "color" && !isValidHexColor(value)) {
      errors[field.key] = "Use a 6-digit hex colour such as #0F8A80.";
    }
  }

  const rowCount = Object.values(rowErrors).reduce((sum, list) => sum + list.length, 0);
  return { errors, rowErrors, count: Object.keys(errors).length + rowCount };
}
