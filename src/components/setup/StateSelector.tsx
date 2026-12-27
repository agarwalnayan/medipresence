import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { STATES } from "../../config/states";
import { getWebsiteConfiguration } from "../../config/websiteConfigurations";
import type { BusinessTypeDefinition } from "../../config/types";

/**
 * Step 1 — state selection. Two large, keyboard-accessible cards.
 * When a business type is already known (e.g. `/build?business=clinic`),
 * choosing a state opens that preview directly so the owner never repeats a
 * selection they have already made.
 */
export function StateSelector({
  preselectedBusiness,
}: {
  preselectedBusiness?: BusinessTypeDefinition;
}) {
  const navigate = useNavigate();

  return (
    <div>
      {preselectedBusiness && (
        <div className="mb-6 flex flex-col gap-2 rounded-lg border border-border bg-secondary px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="text-secondary-foreground">
            <span className="font-semibold text-foreground">Business type already selected:</span>{" "}
            {preselectedBusiness.name} — {preselectedBusiness.tagline.toLowerCase()}. Choose your
            state to open the preview.
          </p>
          <Link
            to="/build"
            className="shrink-0 font-medium text-primary underline-offset-2 hover:underline"
          >
            Choose a different business type
          </Link>
        </div>
      )}

      <ul className="grid gap-5 md:grid-cols-2" aria-label="Choose your state">
        {STATES.map((state) => {
          const target = preselectedBusiness
            ? getWebsiteConfiguration(state.code, preselectedBusiness.id).path
            : `/build/${state.slug}`;

          return (
            <li key={state.code}>
              <button
                type="button"
                onClick={() => navigate(target)}
                className="group flex h-full w-full flex-col rounded-xl border border-border bg-white p-6 text-left shadow-sm transition-colors hover:border-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:p-8"
              >
                <span className="mb-5 inline-flex h-12 min-w-12 items-center justify-center rounded-lg bg-secondary px-3 text-base font-bold text-primary">
                  {state.code}
                </span>
                <span className="text-xl font-bold text-foreground">{state.name}</span>
                <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {state.description}
                </span>
                <span className="mt-4 flex items-start gap-2 rounded-lg bg-secondary px-3 py-2.5 text-xs leading-relaxed text-secondary-foreground">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{state.highlight}</span>
                </span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {preselectedBusiness
                    ? `Preview ${preselectedBusiness.name} in ${state.name}`
                    : `Choose business type in ${state.name}`}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        The state you choose decides which legal-information checklist is shown alongside the
        website. Nothing you select here is stored — the selection lives in the page address, so
        you can bookmark or share a preview.
      </p>
    </div>
  );
}
