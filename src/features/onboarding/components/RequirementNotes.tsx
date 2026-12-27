import { Info, ShieldAlert } from "lucide-react";
import type { ModuleId, WebsiteConfiguration } from "../../../config/types";
import { REQUIREMENT_STATUS_META } from "../../../config/requirements";
import { requirementsForModules } from "../config/steps";
import { cn } from "../../../components/ui/cn";

/**
 * Small, plain-language note explaining why an onboarding section exists,
 * sourced directly from the shared requirements matrix. Items classified as
 * pending-verification keep that classification and wording.
 */
export function RequirementNotes({
  config,
  moduleIds,
  className,
}: {
  config: WebsiteConfiguration;
  moduleIds?: ModuleId[];
  className?: string;
}) {
  const items = requirementsForModules(config, moduleIds);
  if (items.length === 0) return null;
  const includesPending = items.some((item) => item.status === "pending-verification");

  return (
    <div
      className={cn(
        "rounded-lg border border-dashed border-border bg-secondary/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground",
        className,
      )}
    >
      <p className="flex items-center gap-1.5 font-semibold text-foreground">
        <Info className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        Why this section is here
      </p>
      <ul className="mt-2 space-y-2">
        {items.map((item) => {
          const meta = REQUIREMENT_STATUS_META[item.status];
          return (
            <li key={item.id} className="flex flex-col gap-1 sm:flex-row sm:gap-2">
              <span
                className={cn(
                  "inline-flex w-fit shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                  meta.badgeClass,
                )}
              >
                {meta.label}
              </span>
              <span>
                <span className="font-medium text-foreground">{item.title}.</span> {item.detail}
              </span>
            </li>
          );
        })}
      </ul>
      {includesPending && (
        <p className="mt-2 flex items-start gap-1.5 rounded-md border border-amber-300 bg-amber-50/70 px-3 py-2 text-[11px] text-amber-950">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Items marked pending legal verification are shown so you can prepare, but they are
            not treated as confirmed legal obligations. Nothing here is legal advice.
          </span>
        </p>
      )}
    </div>
  );
}
