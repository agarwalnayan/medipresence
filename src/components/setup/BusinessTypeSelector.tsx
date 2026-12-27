import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BUSINESS_TYPES } from "../../config/businessTypes";
import { MODULE_DEFINITIONS } from "../../config/modules";
import { getWebsiteConfiguration } from "../../config/websiteConfigurations";
import type { StateDefinition } from "../../config/types";

/**
 * Step 2 — business type selection for the chosen state. Each card links
 * straight to the matching website preview; module chips are read from that
 * configuration so the owner can see what is included before opening it.
 */
export function BusinessTypeSelector({ state }: { state: StateDefinition }) {
  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 rounded-lg border border-border bg-secondary px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-secondary-foreground">
          <span className="font-semibold text-foreground">State selected:</span> {state.name}
        </p>
        <Link
          to="/build"
          className="inline-flex shrink-0 items-center gap-1.5 font-medium text-primary underline-offset-2 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Change state
        </Link>
      </div>

      <ul className="grid gap-6 md:grid-cols-2" aria-label={`Choose a business type in ${state.name}`}>
        {BUSINESS_TYPES.map((type) => {
          const config = getWebsiteConfiguration(state.code, type.id);
          const includedModules = config.modules
            .map((id) => MODULE_DEFINITIONS[id])
            .filter((definition) => definition.kind !== "feature");

          return (
            <li key={type.id}>
              <Link
                to={config.path}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-colors hover:border-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
                  <img
                    src={type.image}
                    alt={type.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {type.tagline}
                  </p>
                  <p className="mt-1 text-xl font-bold text-foreground">{type.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {type.description}
                  </p>

                  <ul
                    className="mt-4 flex flex-wrap gap-1.5"
                    aria-label={`Modules included for ${type.name} in ${state.name}`}
                  >
                    {includedModules.map((definition) => (
                      <li
                        key={definition.id}
                        className="rounded-full border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                      >
                        {definition.label}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Preview {type.name} website in {state.name}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        Each preview uses a fictional sample business for that state and business type. You can
        switch business type or state at any time from the bar at the top of the preview.
      </p>
    </div>
  );
}
