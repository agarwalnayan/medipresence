import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight } from "lucide-react";
import { getStateByCode } from "../../../config/states";
import { BUSINESS_TYPE_BY_ID } from "../../../config/businessTypes";
import { getField, type OnboardingFieldDefinition } from "../config/fields";
import { requiredOnboardingKeys } from "../config/infoFields";
import { setupStepPath } from "../config/steps";
import { useOnboarding } from "../context/OnboardingContext";
import { useEnsuredProject, useSetupConfig } from "../hooks/useSetupProject";
import { OnboardingShell } from "../components/OnboardingShell";
import { SectionCard } from "../components/SectionCard";
import { FormField } from "../fields/FormField";
import { TextControl } from "../fields/TextControl";
import { fieldDomId } from "../components/fieldId";
import {
  hasErrors,
  validateBusinessStep,
  type FieldErrors,
} from "../validation/validators";
import { RouteFallback } from "../../../components/shared/RouteFallback";
import type { BusinessInformation } from "../model/types";

type BusinessFieldKey = keyof BusinessInformation;

const BUSINESS_STEP_FIELDS: { key: BusinessFieldKey; section: "basics" | "contact" }[] = [
  { key: "businessName", section: "basics" },
  { key: "tagline", section: "basics" },
  { key: "address", section: "contact" },
  { key: "phone", section: "contact" },
  { key: "email", section: "contact" },
  { key: "whatsapp", section: "contact" },
  { key: "openingHours", section: "contact" },
];

/**
 * `/setup/:stateSlug/:businessType/business` — common business information.
 * Only the fields relevant to every business type are shown here; legal and
 * business-specific details live in the next step.
 */
export default function SetupBusinessPage() {
  const config = useSetupConfig();
  const project = useEnsuredProject(config);
  const { updateProject } = useOnboarding();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!config) return;
    const type = BUSINESS_TYPE_BY_ID[config.businessType];
    document.title = `Business information — ${type.name} website — MediPresence`;
  }, [config]);

  if (!config) return <Navigate to="/build" replace />;

  const state = getStateByCode(config.state);
  const type = BUSINESS_TYPE_BY_ID[config.businessType];
  const detailsPath = setupStepPath(state.slug, type.slug, "details");
  const basePath = setupStepPath(state.slug, type.slug, "business");

  if (!project) {
    return (
      <div className="container py-20">
        <RouteFallback label="Preparing your website project…" />
      </div>
    );
  }

  const info = project.businessInformation;
  const requiredKeys = requiredOnboardingKeys(config);
  const allErrors: FieldErrors = validateBusinessStep(info);
  const visibleError = (key: string): string | undefined =>
    submitted || touched[key] ? allErrors[key] : undefined;
  const errorCount = Object.keys(allErrors).length;

  const updateField = (key: BusinessFieldKey, value: string) => {
    updateProject((previous) => ({
      ...previous,
      businessInformation: { ...previous.businessInformation, [key]: value },
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(allErrors)) {
      const firstKey = Object.keys(allErrors)[0];
      const element = firstKey ? document.getElementById(fieldDomId(firstKey)) : null;
      element?.focus();
      element?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    navigate(detailsPath);
  };

  const renderField = (key: BusinessFieldKey) => {
    const fieldKey = `businessInformation.${key}`;
    const definition: OnboardingFieldDefinition = getField(fieldKey);
    const id = fieldDomId(fieldKey);
    const error = visibleError(fieldKey);
    return (
      <FormField
        key={fieldKey}
        id={id}
        label={definition.label}
        required={requiredKeys.has(fieldKey)}
        help={definition.help}
        error={error}
      >
        <TextControl
          id={id}
          kind={definition.kind === "textarea" ? "textarea" : definition.kind === "email" ? "email" : definition.kind === "tel" ? "tel" : "text"}
          value={info[key]}
          onChange={(value) => updateField(key, value)}
          onBlur={() => setTouched((previous) => ({ ...previous, [fieldKey]: true }))}
          placeholder={definition.placeholder}
          helpId={`${id}-help`}
          error={Boolean(error)}
          autoComplete={
            key === "businessName"
              ? "organization"
              : key === "phone" || key === "whatsapp"
                ? "tel"
                : key === "email"
                  ? "email"
                  : key === "address"
                    ? "street-address"
                    : "off"
          }
          rows={key === "openingHours" ? 3 : 3}
        />
      </FormField>
    );
  };

  return (
    <OnboardingShell
      config={config}
      currentStep="business"
      title="Tell visitors about your business"
      description="Start with the details every visitor looks for: who you are and how to reach you. Required fields are marked; optional fields can be left blank and the preview will label any sample content clearly."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {submitted && errorCount > 0 && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-foreground"
          >
            <p className="flex items-center gap-2 font-semibold text-destructive">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              Please fix {errorCount} {errorCount === 1 ? "detail" : "details"} before continuing
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
              {Object.entries(allErrors).map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
            </ul>
          </div>
        )}

        <SectionCard
          id="basics"
          title="Business basics"
          description="How your business is named on the website."
        >
          {BUSINESS_STEP_FIELDS.filter((item) => item.section === "basics").map((item) =>
            renderField(item.key),
          )}
        </SectionCard>

        <SectionCard
          id="contact"
          title="Contact & opening hours"
          description="Shown in the header, contact section, footer and contact buttons. Use only business contact details."
        >
          <div className="grid gap-5 md:grid-cols-2">
            {BUSINESS_STEP_FIELDS.filter((item) => item.section === "contact" && item.key !== "openingHours").map(
              (item) => (
                <div key={item.key} className={item.key === "address" ? "md:col-span-2" : undefined}>
                  {renderField(item.key)}
                </div>
              ),
            )}
          </div>
          {renderField("openingHours")}
          <p className="rounded-lg border border-dashed border-border bg-secondary/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            Do not add patient details, prescriptions or medical records anywhere on the website.
          </p>
        </SectionCard>

        <div className="sticky bottom-0 z-10 -mx-4 border-t border-border bg-background/95 px-4 py-4 backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Save &amp; continue to branding &amp; content
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to={basePath}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Save &amp; finish later
            </Link>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Your entries are saved automatically in this browser tab only.
          </p>
        </div>
      </form>
    </OnboardingShell>
  );
}
