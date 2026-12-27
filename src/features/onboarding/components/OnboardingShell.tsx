import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, LayoutDashboard } from "lucide-react";
import type { BusinessTypeDefinition, StateDefinition, WebsiteConfiguration } from "../../../config/types";
import { getStateByCode } from "../../../config/states";
import { BUSINESS_TYPE_BY_ID } from "../../../config/businessTypes";
import { cn } from "../../../components/ui/cn";
import { useOnboarding } from "../context/OnboardingContext";
import { ONBOARDING_STEPS, setupBasePath, setupStepPath } from "../config/steps";

/**
 * Shared shell for the onboarding form steps. The progress list is URL-driven
 * and its tick marks come from the project's real completion status.
 */
export function OnboardingShell({
  config,
  currentStep,
  title,
  description,
  children,
  headerExtra,
}: {
  config: WebsiteConfiguration;
  currentStep: "business" | "details";
  title: string;
  description: string;
  children: ReactNode;
  headerExtra?: ReactNode;
}) {
  const state: StateDefinition = getStateByCode(config.state);
  const type: BusinessTypeDefinition = BUSINESS_TYPE_BY_ID[config.businessType];
  const { project } = useOnboarding();
  const completion = project?.previewConfiguration.configKey === config.key ? project.completionStatus : undefined;
  const base = setupBasePath(state.slug, type.slug);

  return (
    <section className="bg-background pb-16 pt-6 md:pb-20 md:pt-8">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          {/* Selection context — never asks the owner to choose state/type again */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-border bg-white px-3 py-1.5 font-semibold text-foreground">
                {state.name} <span className="text-muted-foreground">·</span> {type.name}
              </span>
              <span className="text-muted-foreground">Saved automatically for this browser tab</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium">
              <Link to={base} className="text-primary hover:underline">
                Project overview
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                Dashboard
              </Link>
            </div>
          </div>

          <nav aria-label="Onboarding progress" className="mb-8 rounded-xl border border-border bg-white p-4 shadow-sm">
            <ol className="grid gap-3 sm:grid-cols-3">
              {ONBOARDING_STEPS.map((step, index) => {
                const stepState = completion?.steps[step.id];
                const isDone = Boolean(stepState?.complete);
                const isCurrent = step.id === currentStep;
                const target =
                  step.id === "preview"
                    ? setupStepPath(state.slug, type.slug, "preview")
                    : setupStepPath(state.slug, type.slug, step.id);
                return (
                  <li key={step.id}>
                    <Link
                      to={target}
                      aria-current={isCurrent ? "step" : undefined}
                      className={cn(
                        "flex h-full items-start gap-3 rounded-lg border px-3 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isCurrent
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background hover:bg-secondary",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                          isDone
                            ? "border-primary bg-primary text-primary-foreground"
                            : isCurrent
                              ? "border-primary bg-white text-primary"
                              : "border-border bg-white text-muted-foreground",
                        )}
                      >
                        {isDone ? <Check className="h-4 w-4" /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block text-sm font-semibold",
                            isCurrent ? "text-foreground" : "text-foreground/90",
                          )}
                        >
                          {step.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                          {step.id === "preview"
                            ? "View your website"
                            : stepState
                              ? `${stepState.completedRequired} of ${stepState.totalRequired} required`
                              : step.description}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mb-7">
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              Create your business website
            </p>
            <h1 className="text-2xl font-bold text-foreground md:text-4xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {description}
            </p>
            {headerExtra}
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}
