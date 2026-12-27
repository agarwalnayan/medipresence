import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, ArrowRight, Eye } from "lucide-react";
import { getStateByCode } from "../../../config/states";
import { BUSINESS_TYPE_BY_ID } from "../../../config/businessTypes";
import {
  ONBOARDING_FIELDS,
  getField,
  isFieldVisible as isFieldVisibleForConfig,
  type OnboardingFieldDefinition,
} from "../config/fields";
import { requiredOnboardingKeys } from "../config/infoFields";
import {
  setupBasePath,
  setupStepPath,
  visibleDetailsSections,
  type DetailsSectionDefinition,
} from "../config/steps";
import { useOnboarding } from "../context/OnboardingContext";
import { useEnsuredProject, useSetupConfig } from "../hooks/useSetupProject";
import { OnboardingShell } from "../components/OnboardingShell";
import { SectionCard } from "../components/SectionCard";
import { RequirementNotes } from "../components/RequirementNotes";
import { FormField } from "../fields/FormField";
import { TextControl } from "../fields/TextControl";
import { ColorField } from "../fields/ColorField";
import { ImageUploadField } from "../fields/ImageUploadField";
import { validateDetailsStep } from "../validation/detailsValidation";
import { fieldDomId } from "../components/fieldId";
import { RouteFallback } from "../../../components/shared/RouteFallback";
import type { WebsiteProject } from "../model/types";

function getAtPath(source: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((current, segment) => {
    if (current && typeof current === "object") {
      return (current as Record<string, unknown>)[segment];
    }
    return undefined;
  }, source);
}

function setAtPath<T>(source: T, path: string, value: unknown): T {
  const [head, ...rest] = path.split(".");
  if (rest.length === 0) {
    return { ...(source as object), [head]: value } as T;
  }
  const record = source as Record<string, unknown>;
  return { ...record, [head]: setAtPath(record[head], rest.join("."), value) } as T;
}

type TextKind = "text" | "textarea" | "email" | "tel" | "url";

function asTextKind(kind: OnboardingFieldDefinition["kind"]): TextKind {
  switch (kind) {
    case "textarea":
      return "textarea";
    case "email":
      return "email";
    case "tel":
      return "tel";
    case "url":
      return "url";
    default:
      return "text";
  }
}

/** `/setup/:stateSlug/:businessType/details` — branding, wording and business-specific content. */
export default function SetupDetailsPage() {
  const config = useSetupConfig();
  const project = useEnsuredProject(config);
  const { updateProject } = useOnboarding();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!config) return;
    const type = BUSINESS_TYPE_BY_ID[config.businessType];
    document.title = `Branding & content — ${type.name} website — MediPresence`;
  }, [config]);

  const validation = useMemo(
    () => (config && project ? validateDetailsStep(project, config) : undefined),
    [config, project],
  );

  if (!config) return <Navigate to="/build" replace />;

  const state = getStateByCode(config.state);
  const type = BUSINESS_TYPE_BY_ID[config.businessType];
  const base = setupBasePath(state.slug, type.slug);
  const businessPath = setupStepPath(state.slug, type.slug, "business");
  const previewPath = setupStepPath(state.slug, type.slug, "preview");

  if (!project || !validation) {
    return (
      <div className="container py-20">
        <RouteFallback label="Preparing your website project…" />
      </div>
    );
  }

  const requiredKeys = requiredOnboardingKeys(config);
  const sections = visibleDetailsSections(config);

  const updateField = (key: string, value: unknown) => {
    updateProject((previous) => setAtPath<WebsiteProject>(previous, key, value));
  };

  const visibleError = (key: string): string | undefined =>
    submitted || touched[key] ? validation.errors[key] : undefined;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const result = validateDetailsStep(project, config);
    if (result.count > 0) {
      window.requestAnimationFrame(() => {
        document.getElementById("details-errors")?.scrollIntoView({ block: "start", behavior: "smooth" });
      });
      return;
    }
    navigate(previewPath);
  };

  const renderField = (field: OnboardingFieldDefinition) => {
    const key = field.key;
    const id = fieldDomId(key);
    const value = String(getAtPath(project, key) ?? "");
    const required = requiredKeys.has(key);
    const error = visibleError(key);
    const helpId = `${id}-help`;

    if (field.kind === "list" && field.listKind) {
      return (
        <div key={key} id={id} className="scroll-mt-24 space-y-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-sm font-semibold text-foreground">{field.label}</h3>
            <span
              className={
                required
                  ? "rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary"
                  : "rounded-full border border-border bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground"
              }
            >
              {required ? "Required" : "Optional"}
            </span>
          </div>
          {field.help && (
            <p id={helpId} className="text-xs leading-relaxed text-muted-foreground">
              {field.help}
            </p>
          )}
          {error && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {error}
            </p>
          )}
        </div>
      );
    }

    if (field.kind === "image") {
      const isLogo = key === "branding.logoDataUrl";
      const fileNameKey = isLogo
        ? "branding.logoFileName"
        : "businessContent.pharmacist.photoFileName";
      const fileName = String(getAtPath(project, fileNameKey) ?? "");
      return (
        <FormField
          key={key}
          id={id}
          label={field.label}
          required={required}
          help={field.help}
          error={error}
          className="sm:col-span-2"
        >
          <ImageUploadField
            id={id}
            value={value}
            fileName={fileName}
            previewLabel={field.label}
            shape={isLogo ? "square" : "portrait"}
            onChange={(dataUrl, name) => {
              updateProject((previous) => {
                const withImage = setAtPath<WebsiteProject>(previous, key, dataUrl);
                return setAtPath<WebsiteProject>(withImage, fileNameKey, name);
              });
            }}
          />
        </FormField>
      );
    }

    if (field.kind === "color") {
      const fallback = key === "branding.primaryColor" ? "#0F8A80" : "#1EA65F";
      return (
        <FormField
          key={key}
          id={id}
          label={field.label}
          required={required}
          help={field.help}
          error={error}
        >
          <ColorField
            id={id}
            label={field.label}
            value={value}
            fallback={fallback}
            onChange={(next) => updateField(key, next)}
            error={error}
            helpId={helpId}
          />
        </FormField>
      );
    }

    if (field.kind === "checkbox") {
      return (
        <div key={key} id={id}>
          <label
            htmlFor={id}
            className="flex items-start gap-3 rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground"
          >
            <input
              id={id}
              type="checkbox"
              checked={value === "true"}
              onChange={(event) => updateField(key, event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <span>
              <span className="font-medium">{field.label}</span>
              <span className="ml-2 text-xs text-muted-foreground">
                {required ? "Required" : "Optional"}
              </span>
              {field.help && (
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {field.help}
                </span>
              )}
            </span>
          </label>
        </div>
      );
    }

    return (
      <FormField
        key={key}
        id={id}
        label={field.label}
        required={required}
        help={field.help}
        error={error}
        className={field.kind === "textarea" ? "sm:col-span-2" : undefined}
      >
        <TextControl
          id={id}
          kind={asTextKind(field.kind)}
          value={value}
          onChange={(next) => updateField(key, next)}
          onBlur={() => setTouched((previous) => ({ ...previous, [key]: true }))}
          placeholder={field.placeholder}
          helpId={helpId}
          error={Boolean(error)}
          rows={field.kind === "textarea" ? 3 : 2}
        />
      </FormField>
    );
  };

  const renderSection = (section: DetailsSectionDefinition) => {
    const fields = visibleDetailsFieldsForSection(section.id, config);
    const inlineFields = fields.filter((field) => field.kind !== "list");
    const listFields = fields.filter((field) => field.kind === "list");

    return (
      <SectionCard key={section.id} id={section.id} title={section.title} description={section.description}>
        {section.id === "branding" && (
          <div className="rounded-lg border border-dashed border-border bg-secondary/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">
              {project.businessInformation.businessName || "Your business name"}
            </span>
            {project.businessInformation.tagline ? ` · ${project.businessInformation.tagline}` : ""} — your
            business name and tagline are set in the{" "}
            <Link to={businessPath} className="font-medium text-primary hover:underline">
              Business information step
            </Link>
            , so you do not need to enter them again here.
          </div>
        )}
        {inlineFields.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">{inlineFields.map(renderField)}</div>
        )}
        {listFields.length > 0 && (
          <div className="space-y-8">{listFields.map((field) => renderField(field))}</div>
        )}
        <RequirementNotes config={config} moduleIds={section.requirementModules} />
      </SectionCard>
    );
  };

  const hasPatientCareNote = config.businessType !== "pharmacy";

  return (
    <OnboardingShell
      config={config}
      currentStep="details"
      title="Make the website yours"
      description="Choose your colours and logo, write the words visitors will read, and add the information your business type needs. Use only business details — never patient records, prescriptions or medical histories."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {submitted && validation.count > 0 && (
          <div
            id="details-errors"
            role="alert"
            tabIndex={-1}
            className="scroll-mt-24 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-foreground"
          >
            <p className="flex items-center gap-2 font-semibold text-destructive">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              Please fix {validation.count} {validation.count === 1 ? "detail" : "details"} before continuing
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Items still using sample content are clearly labelled in the preview if you want to look
              around first — use “Preview with current details” below.
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
              {Object.entries(validation.errors).map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
              {Object.entries(validation.rowErrors).map(([key, messages]) => (
                <li key={key}>
                  {getField(key).label}: {messages.join(" ")}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quick section index — working in-page links */}
        <nav
          aria-label="Branding and content sections"
          className="rounded-xl border border-border bg-white p-4 shadow-sm"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            On this page
          </p>
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {section.navLabel}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Only sections that apply to your {state.name} {type.name.toLowerCase()} website are shown.
          </p>
        </nav>

        {sections.map(renderSection)}

        {hasPatientCareNote && (
          <p className="rounded-lg border border-dashed border-border bg-secondary/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            Do not upload prescriptions, patient photographs or medical records anywhere in this demo.
            Uploaded logo and pharmacist photographs stay in this browser tab and are never sent to a
            server. This demo never claims legal compliance — items marked pending legal verification
            remain unverified.
          </p>
        )}

        <div className="sticky bottom-0 z-10 -mx-4 border-t border-border bg-background/95 px-4 py-4 backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Save &amp; continue to preview
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to={previewPath}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Eye className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
              Preview with current details
            </Link>
            <Link
              to={businessPath}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Back to business information
            </Link>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Your entries are saved automatically in this browser tab only. Project link:{" "}
            <span className="font-mono">{base}</span>
          </p>
        </div>
      </form>
    </OnboardingShell>
  );
}

/** Visible detail fields that belong to one section, in declaration order. */
function visibleDetailsFieldsForSection(
  sectionId: string,
  config: import("../../../config/types").WebsiteConfiguration,
): OnboardingFieldDefinition[] {
  return ONBOARDING_FIELDS.filter(
    (field) =>
      field.step === "details" &&
      field.section === sectionId &&
      isFieldVisibleForConfig(field, config),
  );
}
