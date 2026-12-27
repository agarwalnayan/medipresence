import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Layers, ListChecks, ShieldAlert, Sparkles } from "lucide-react";
import type { ModuleId, RequirementItem, RequirementStatus, WebsiteConfiguration } from "../../config/types";
import { getStateByCode } from "../../config/states";
import { BUSINESS_TYPE_BY_ID } from "../../config/businessTypes";
import { MODULE_DEFINITIONS } from "../../config/modules";
import { moduleHref } from "../../config/navigation";
import {
  LAST_VERIFIED,
  REQUIREMENT_STATUS_META,
  REQUIREMENT_STATUS_ORDER,
  findWebsiteConfigurationByPath,
  recommendedOptionalModules,
  requiredInfoFields,
  summariseRequirements,
} from "../../config";
import { getDemoBusinessById } from "../../data/demoBusinesses";
import { cn } from "../../components/ui/cn";

const AUDIENCE_LABEL: Record<RequirementItem["audience"], string> = {
  website: "Published on the website",
  premises: "Offline duty at the premises",
  operations: "Ongoing operating practice",
};

const MODULE_KIND_LABEL: Record<(typeof MODULE_DEFINITIONS)[ModuleId]["kind"], string> = {
  page: "Dedicated page",
  section: "On-page section",
  feature: "Feature inside another module",
};

const MODULE_GROUP_LABEL: Record<(typeof MODULE_DEFINITIONS)[ModuleId]["group"], string> = {
  core: "Core pages",
  commercial: "Business modules",
  "legal-transparency": "Legal & transparency modules",
};

const MODULE_GROUP_ORDER: (typeof MODULE_DEFINITIONS)[ModuleId]["group"][] = [
  "core",
  "commercial",
  "legal-transparency",
];

function modulePreviewLink(config: WebsiteConfiguration, moduleId: ModuleId, stateSlug: string): string {
  const href = moduleHref(config, moduleId, stateSlug);
  return href.startsWith("#") ? `${config.path}${href}` : href;
}

/** `/plan/:stateSlug/:businessType` — what the selected configuration includes. */
export default function WebsitePlanPage() {
  const { stateSlug, businessType } = useParams<{ stateSlug: string; businessType: string }>();
  const config = findWebsiteConfigurationByPath(stateSlug, businessType);

  useEffect(() => {
    if (!config) return;
    const state = getStateByCode(config.state);
    const type = BUSINESS_TYPE_BY_ID[config.businessType];
    document.title = `Website plan — ${type.name} in ${state.name} — MediPresence`;
  }, [config]);

  if (!config) {
    return <Navigate to="/build" replace />;
  }

  const state = getStateByCode(config.state);
  const type = BUSINESS_TYPE_BY_ID[config.businessType];
  const business = getDemoBusinessById(config.demoBusinessId);
  const summary = summariseRequirements(config.requirements);
  const fields = requiredInfoFields(config);
  const legalFields = fields.filter((field) => field.rationale === "legal");
  const commercialFields = fields.filter((field) => field.rationale === "commercial");
  const optionalModules = recommendedOptionalModules(config);

  const modulesByGroup = MODULE_GROUP_ORDER.map((group) => ({
    group,
    modules: config.modules
      .map((id) => MODULE_DEFINITIONS[id])
      .filter((definition) => definition.group === group),
  })).filter((entry) => entry.modules.length > 0);

  const requirementsByStatus = REQUIREMENT_STATUS_ORDER.map((status) => ({
    status,
    items: config.requirements.filter((item) => item.status === status),
  })).filter((entry) => entry.items.length > 0);

  return (
    <section className="section pt-10 md:pt-14">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          <Link
            to={`/build/${state.slug}`}
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to business types in {state.name}
          </Link>

          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            Website plan · {state.name} · {type.name}
          </p>
          <h1 className="mb-4 text-3xl font-bold md:text-4xl">
            What the {state.name} {type.name.toLowerCase()} website includes
          </h1>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            This page shows exactly what the preview is built from: the modules switched on for{" "}
            {state.name} and {type.name}, the business information you will need to collect, optional
            add-ons, and the legal-information checklist with its verification status.
          </p>

          <div className="mb-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to={config.path}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Open website preview
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/build"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Change state
            </Link>
          </div>

          {/* Summary */}
          <dl className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard label="Template & layout" value={type.name} hint={`Uses the ${config.layout} layout with the ${config.template} template`} />
            <SummaryCard label="Modules enabled" value={String(config.modules.length)} hint="Only modules that belong to this business type" />
            <SummaryCard
              label="Information fields"
              value={String(fields.length)}
              hint={`${legalFields.length} for legal/transparency items, ${commercialFields.length} commercial`}
            />
            <SummaryCard
              label="Legal checklist"
              value={`${summary.legalVerified} verified legal · ${summary.pendingVerification} pending`}
              hint={`${summary.conditional} conditional, ${summary.recommended} recommended, ${summary.optional} optional — unverified items are never counted as legal requirements`}
            />
          </dl>

          <div className="mb-12 rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-secondary-foreground">
            <span className="font-semibold text-foreground">Sample business in this preview:</span>{" "}
            {business.name}, {business.city}, {business.stateName}. All names, licence or
            registration numbers, qualifications, rates and services are fictional sample content.
          </div>

          {/* Modules */}
          <section aria-labelledby="plan-modules" className="mb-14">
            <div className="mb-6 flex items-start gap-3">
              <Layers className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 id="plan-modules" className="text-2xl font-bold">Enabled modules</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Each module is reusable and switched on only for the business types where it makes
                  sense. A clinic never receives a test catalogue; a pharmacy never receives scan
                  preparation instructions.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {modulesByGroup.map(({ group, modules }) => (
                <div key={group}>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {MODULE_GROUP_LABEL[group]}
                  </h3>
                  <ul className="grid gap-4 md:grid-cols-2">
                    {modules.map((definition) => (
                      <li
                        key={definition.id}
                        className="rounded-lg border border-border bg-white p-5 shadow-sm"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="text-base font-semibold text-foreground">{definition.label}</h4>
                          <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
                            {MODULE_KIND_LABEL[definition.kind]}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {definition.description}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                          <code className="rounded bg-secondary px-1.5 py-0.5 font-mono">{definition.id}</code>
                          {definition.kind === "page" && (
                            <Link
                              to={modulePreviewLink(config, definition.id, state.slug)}
                              className="font-medium text-primary hover:underline"
                            >
                              Open page in preview
                            </Link>
                          )}
                          {definition.kind === "section" && definition.id !== "home" && (
                            <Link
                              to={modulePreviewLink(config, definition.id, state.slug)}
                              className="font-medium text-primary hover:underline"
                            >
                              Jump to section in preview
                            </Link>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Required info fields */}
          <section aria-labelledby="plan-info" className="mb-14">
            <div className="mb-6 flex items-start gap-3">
              <ListChecks className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 id="plan-info" className="text-2xl font-bold">Business information to collect</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Keep these details ready before the website goes live. The preview uses clearly
                  labelled sample values for every field.
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <InfoFieldGroup
                title="For legal & transparency items"
                description="Needed for the legal or transparency items listed for this configuration."
                fields={legalFields}
                tone="legal"
              />
              <InfoFieldGroup
                title="For a complete website"
                description="Commercial information that makes the website genuinely useful to customers and patients."
                fields={commercialFields}
                tone="commercial"
              />
            </div>
          </section>

          {/* Recommended optional modules */}
          <section aria-labelledby="plan-optional" className="mb-14">
            <div className="mb-6 flex items-start gap-3">
              <Sparkles className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 id="plan-optional" className="text-2xl font-bold">Recommended optional add-ons</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Commercially useful extras you can add later. None of these is a legal
                  requirement, and none is enabled in this preview.
                </p>
              </div>
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {optionalModules.map((optional) => (
                <li key={optional.id} className="rounded-lg border border-border bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground">{optional.label}</h3>
                    {optional.id === "stock-pricing-disclosures" && (
                      <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
                        Conditional — hospital/inpatient only
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {optional.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Requirements matrix */}
          <section aria-labelledby="plan-requirements" className="mb-12">
            <div className="mb-6 flex items-start gap-3">
              <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 id="plan-requirements" className="text-2xl font-bold">
                  Legal information checklist — {state.name} {type.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Each item is classified by status and kept separate from commercial
                  recommendations. Items marked <strong>pending legal verification</strong> are shown
                  as proposed or unverified information — not as operative law.
                </p>
              </div>
            </div>

            <div className="mb-8 rounded-xl border border-dashed border-amber-400 bg-amber-50/60 p-5 text-sm leading-relaxed text-amber-950">
              <p className="font-semibold">Demonstration checklist — not legal advice</p>
              <p className="mt-1">
                Classifications and verification dates reflect a desk review last updated on{" "}
                <strong>{LAST_VERIFIED}</strong>. The 2026 UPFSDA directive and the Maharashtra
                Clinical Establishments Bill, 2026 could not be checked against their primary
                published texts during that review, so their items carry the source details we
                have and remain marked for verification. Confirm every item with the issuing
                authority or a qualified professional before relying on it.
              </p>
            </div>

            <div className="space-y-10">
              {requirementsByStatus.map(({ status, items }) => (
                <RequirementGroup key={status} status={status} items={items} config={config} stateSlug={state.slug} />
              ))}
            </div>
          </section>

          <div className="rounded-xl border border-border bg-secondary p-6">
            <h2 className="text-lg font-semibold text-foreground">How this demo describes compliance</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary-foreground">
              The preview publishes sample versions of the website disclosures listed above and
              labels them “Sample information — replace with verified business details.” It does
              not claim legal compliance, government approval or regulatory certification.{" "}
              <Link to={`/build/${state.slug}`} className="font-medium text-primary hover:underline">
                Change business type
              </Link>{" "}
              or{" "}
              <Link to="/build" className="font-medium text-primary hover:underline">
                change state
              </Link>{" "}
              to compare another combination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-lg border border-border bg-white p-5 shadow-sm">
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1.5 text-lg font-bold leading-snug text-foreground">{value}</dd>
      <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{hint}</dd>
    </div>
  );
}

function InfoFieldGroup({
  title,
  description,
  fields,
  tone,
}: {
  title: string;
  description: string;
  fields: { id: string; label: string; example: string }[];
  tone: "legal" | "commercial";
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-sm md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <span
          className={cn(
            "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
            tone === "legal"
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-border bg-secondary text-secondary-foreground",
          )}
        >
          {fields.length} field{fields.length === 1 ? "" : "s"}
        </span>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">{description}</p>
      {fields.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
          No fields in this group for this configuration.
        </p>
      ) : (
        <ul className="space-y-3">
          {fields.map((field) => (
            <li key={field.id} className="rounded-lg border border-border bg-background px-4 py-3">
              <p className="text-sm font-medium text-foreground">{field.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{field.example}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function RequirementGroup({
  status,
  items,
  config,
  stateSlug,
}: {
  status: RequirementStatus;
  items: RequirementItem[];
  config: WebsiteConfiguration;
  stateSlug: string;
}) {
  const meta = REQUIREMENT_STATUS_META[status];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className={cn("rounded-full border px-3 py-1 text-xs font-semibold", meta.badgeClass)}>
          {meta.label}
        </span>
        <span className="text-xs text-muted-foreground">
          {items.length} item{items.length === 1 ? "" : "s"} · {meta.description}
        </span>
      </div>

      <ul className="space-y-4">
        {items.map((item) => {
          const moduleDefinition = item.websiteModule
            ? MODULE_DEFINITIONS[item.websiteModule as ModuleId]
            : undefined;
          const moduleIsEnabled = moduleDefinition
            ? config.modules.includes(moduleDefinition.id)
            : false;
          return (
            <li key={item.id}>
              <article className="rounded-lg border border-border bg-white p-5 shadow-sm md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-base font-semibold leading-snug text-foreground">{item.title}</h3>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                      meta.badgeClass,
                    )}
                  >
                    {meta.label}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="rounded-full border border-border bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                    {AUDIENCE_LABEL[item.audience]}
                  </span>
                  {moduleDefinition && moduleIsEnabled && (
                    <Link
                      to={modulePreviewLink(config, moduleDefinition.id, stateSlug)}
                      className="rounded-full border border-primary/30 bg-primary/5 px-2.5 py-1 font-medium text-primary hover:underline"
                    >
                      Shown in: {moduleDefinition.label}
                    </Link>
                  )}
                  <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-muted-foreground">
                    {item.id}
                  </code>
                </div>

                <dl className="mt-4 grid gap-x-8 gap-y-3 border-t border-border pt-4 text-xs sm:grid-cols-2">
                  <MetaRow label="Source / reference" value={item.source} />
                  <MetaRow label="Provision / circular" value={item.provision} />
                  <MetaRow label="Applicability conditions" value={item.applicability} />
                  <MetaRow label="Effective / commencement status" value={item.effectiveStatus} />
                  <MetaRow label="Last verified" value={item.lastVerified} />
                  <MetaRow
                    label="Verification"
                    value={
                      item.verification === "verified"
                        ? "Verified (desk review)"
                        : item.verification === "pending-verification"
                          ? "Pending verification"
                          : undefined
                    }
                  />
                </dl>

                {item.verificationNote && (
                  <p className="mt-4 rounded-lg bg-secondary px-3 py-2.5 text-xs leading-relaxed text-secondary-foreground">
                    <span className="font-semibold text-foreground">Verification note:</span>{" "}
                    {item.verificationNote}
                  </p>
                )}
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 leading-relaxed text-foreground">{value}</dd>
    </div>
  );
}
