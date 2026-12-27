import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { cn } from "../ui/cn";

const STEPS = [
  { id: 1, label: "Choose your state" },
  { id: 2, label: "Choose your business type" },
  { id: 3, label: "Preview your website" },
] as const;

export type SetupStep = (typeof STEPS)[number]["id"];

/**
 * Shared page shell for the setup journey. Steps are URL-driven so the browser
 * back button, refresh and direct links all behave the same way.
 */
export function WebsiteSetupFlow({
  currentStep,
  title,
  description,
  backLink,
  children,
}: {
  currentStep: SetupStep;
  title: string;
  description: string;
  backLink?: { to: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="section pt-10 md:pt-14">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <ol
            className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground sm:text-sm"
            aria-label="Website setup progress"
          >
            {STEPS.map((step, index) => {
              const isDone = step.id < currentStep;
              const isCurrent = step.id === currentStep;
              return (
                <li key={step.id} className="flex items-center gap-2">
                  <span
                    aria-current={isCurrent ? "step" : undefined}
                    className={cn(
                      "inline-flex items-center gap-2 font-medium",
                      isCurrent ? "text-foreground" : isDone ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold",
                        isCurrent && "border-primary bg-primary text-primary-foreground",
                        isDone && "border-primary bg-primary/10 text-primary",
                        !isCurrent && !isDone && "border-border bg-background",
                      )}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : step.id}
                    </span>
                    <span>{step.label}</span>
                  </span>
                  {index < STEPS.length - 1 && (
                    <span className="mx-1 hidden h-px w-8 bg-border sm:block" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>

          {backLink && (
            <Link
              to={backLink.to}
              className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {backLink.label}
            </Link>
          )}

          <h1 className="mb-3 text-3xl font-bold md:text-4xl">{title}</h1>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>

          {children}
        </div>
      </div>
    </section>
  );
}
