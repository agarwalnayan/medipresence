import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, LayoutDashboard } from "lucide-react";
import { useOnboarding } from "../features/onboarding/context/OnboardingContext";
import { getStateByCode } from "../config/states";
import { BUSINESS_TYPE_BY_ID } from "../config/businessTypes";
import { setupBasePath, setupStepPath } from "../features/onboarding/config/steps";

/**
 * `/dashboard` — small in-memory project summary. There is no backend or
 * account system, so the page is honest about having no active project after
 * a refresh and links back into the setup flow.
 */
export default function DashboardPage() {
  const { project } = useOnboarding();

  useEffect(() => {
    document.title = "Dashboard — MediPresence";
  }, []);

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <div className="mx-auto max-w-xl text-center">
            <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
            </span>
            <h1 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">
              No active project
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              Website projects in this demonstration live only in the current browser tab and
              are cleared when you refresh the page. Choose your state and business type to
              start a project.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/build"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Start a website project
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Explore demos
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const state = getStateByCode(project.state);
  const businessType = BUSINESS_TYPE_BY_ID[project.businessType];
  const base = setupBasePath(state.slug, businessType.slug);
  const completion = project.completionStatus;
  const businessComplete = completion.steps.business.complete;
  const detailsComplete = completion.steps.details.complete;

  return (
    <section className="section">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            Dashboard
          </p>
          <h1 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">
            {project.businessInformation.businessName.trim() || "Your website project"}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {state.name} · {businessType.name}. This project is stored only in this browser tab
            and is cleared when you refresh.
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                label: "Business information",
                value: businessComplete ? "Complete" : "In progress",
                done: businessComplete,
              },
              {
                label: "Branding & content",
                value: detailsComplete ? "Complete" : "In progress",
                done: detailsComplete,
              },
              {
                label: "Preview",
                value: "Available now",
                done: completion.steps.preview.complete,
              },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-border bg-white p-4 shadow-sm">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to={base}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Project overview
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={setupStepPath(state.slug, businessType.slug, "business")}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Edit business information
            </Link>
            <Link
              to={setupStepPath(state.slug, businessType.slug, "preview")}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Open preview
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
