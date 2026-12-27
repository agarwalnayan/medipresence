import { useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  ArrowRight,
  Brush,
  Eye,
  FileText,
  RotateCcw,
  ShieldCheck,
  Store,
} from "lucide-react";
import { getStateByCode } from "../../../config/states";
import { BUSINESS_TYPE_BY_ID, BUSINESS_TYPES } from "../../../config/businessTypes";
import { cn } from "../../../components/ui/cn";
import { useOnboarding } from "../context/OnboardingContext";
import { useEnsuredProject, useSetupConfig } from "../hooks/useSetupProject";
import { setupBasePath, setupStepPath } from "../config/steps";
import { CompletionMeter } from "../components/CompletionMeter";
import { RouteFallback } from "../../../components/shared/RouteFallback";

/**
 * `/setup/:stateSlug/:businessType` — project overview. The state and business
 * type come straight from the demo the visitor was exploring, so nothing is
 * asked again. Entering this route creates the in-memory project.
 */
export default function SetupLandingPage() {
  const config = useSetupConfig();
  const project = useEnsuredProject(config);
  const { resetProject, ensureProject } = useOnboarding();

  useEffect(() => {
    if (!config) return;
    const type = BUSINESS_TYPE_BY_ID[config.businessType];
    document.title = `Create your ${type.name.toLowerCase()} website — MediPresence`;
  }, [config]);

  if (!config) return <Navigate to="/build" replace />;

  const state = getStateByCode(config.state);
  const type = BUSINESS_TYPE_BY_ID[config.businessType];
  const base = setupBasePath(state.slug, type.slug);

  if (!project) {
    return (
      <div className="container py-20">
        <RouteFallback label="Preparing your website project…" />
      </div>
    );
  }

  const completion = project.completionStatus;
  const businessComplete = completion.steps.business.complete;
  const detailsComplete = completion.steps.details.complete;
  const primaryHref =
    completion.state === "not-started" || !businessComplete
      ? setupStepPath(state.slug, type.slug, "business")
      : setupStepPath(state.slug, type.slug, "details");
  const primaryLabel =
    completion.state === "not-started"
      ? "Start with business information"
      : completion.state === "complete"
        ? "Review business information"
        : "Continue setting up";

  const handleReset = () => {
    resetProject();
    ensureProject(config);
  };

  const steps = [
    {
      id: "business",
      title: "Business information",
      description: "Name, address, phone, email, WhatsApp and opening hours.",
      Icon: Store,
      href: setupStepPath(state.slug, type.slug, "business"),
      step: completion.steps.business,
      action: businessComplete ? "Review" : "Add details",
    },
    {
      id: "details",
      title: "Branding & content",
      description:
        "Logo, brand colours, website wording, and the sections that matter for your business type.",
      Icon: Brush,
      href: setupStepPath(state.slug, type.slug, "details"),
      step: completion.steps.details,
      action: detailsComplete ? "Review" : "Configure",
    },
    {
      id: "preview",
      title: "Preview your website",
      description: "See your details inside the existing website template, with a clear preview bar.",
      Icon: Eye,
      href: setupStepPath(state.slug, type.slug, "preview"),
      step: completion.steps.preview,
      action: "Open preview",
    },
  ];

  return (
    <section className="bg-background pb-16 pt-8 md:pb-20 md:pt-12">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-semibold text-primary">
              {state.name} <span aria-hidden="true">·</span> {type.name}
            </span>
            <span className="text-muted-foreground">
              Your selection is carried over from the demo — no need to choose again.
            </span>
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            Create Your Business Website
          </p>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Your {state.name} {type.name.toLowerCase()} website project
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Add your real business details, choose your colours and check how the website looks.
            This is a frontend demonstration: everything stays in this browser tab and is cleared
            when you refresh the page.
          </p>

          <div className="mt-8 rounded-xl border border-border bg-white p-5 shadow-sm md:p-6">
            <CompletionMeter completion={completion} />
            {completion.missingLabels.length > 0 && (
              <div className="mt-5 rounded-lg border border-dashed border-border bg-secondary/60 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Still to add ({completion.missingLabels.length})
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {completion.missingLabels.map((label) => (
                    <li
                      key={label}
                      className="rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  You can preview at any time. Any section without your details yet shows clearly
                  labelled sample content — never as if it were your own.
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to={primaryHref}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {primaryLabel}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={setupStepPath(state.slug, type.slug, "preview")}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Eye className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
                Preview website
              </Link>
              {completion.state !== "not-started" && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
                  Start over
                </button>
              )}
            </div>
          </div>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map(({ id, title, description, Icon, href, step, action }) => (
              <li key={id} className="flex h-full flex-col rounded-xl border border-border bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                      step.complete
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-border bg-secondary text-muted-foreground",
                    )}
                  >
                    {id === "preview"
                      ? step.complete
                        ? "Required details complete"
                        : "Available now"
                      : step.complete
                        ? "Complete"
                        : `${step.completedRequired} of ${step.totalRequired}`}
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold text-foreground">{title}</h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <Link
                  to={href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {action}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-secondary/70 p-5">
              <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Privacy and accuracy
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>• Do not enter real patient records, prescriptions or medical histories.</li>
                <li>• Uploaded images stay in this browser tab and are never sent anywhere.</li>
                <li>• This demo never claims legal compliance or government approval.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                Still exploring?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Open the fictional sample website or read the full checklist for this configuration.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
                <Link to={config.path} className="hover:underline">
                  Open sample demo
                </Link>
                <Link to={`/plan/${state.slug}/${type.slug}`} className="hover:underline">
                  What&apos;s included
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-border bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Other business types in {state.name}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {BUSINESS_TYPES.filter((item) => item.id !== type.id).map((item) => (
                <Link
                  key={item.id}
                  to={`/setup/${state.slug}/${item.id}`}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary"
                >
                  {item.name} website
                </Link>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Opening another business type starts a separate project and replaces the current
              in-memory demo project.
            </p>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Project link: <span className="font-mono">{base}</span> · Frontend demonstration only —
            no account, payment, publishing or permanent storage.
          </p>
        </div>
      </div>
    </section>
  );
}
