import { CheckCircle2, CircleDashed } from "lucide-react";
import type { CompletionStatus } from "../model/types";
import { cn } from "../../../components/ui/cn";

/** Honest progress readout derived only from the requirements matrix. */
export function CompletionMeter({
  completion,
  compact = false,
}: {
  completion: CompletionStatus;
  compact?: boolean;
}) {
  const complete = completion.state === "complete";
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
          {complete ? (
            <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
          ) : (
            <CircleDashed className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          )}
          {complete ? "Required details complete" : "Setup in progress"}
        </p>
        <p className="text-sm font-semibold text-foreground">
          {completion.completedRequired} of {completion.totalRequired} required details
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Required website details completed"
        aria-valuemin={0}
        aria-valuemax={completion.totalRequired}
        aria-valuenow={completion.completedRequired}
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-secondary"
      >
        <div
          className={cn(
            "h-full rounded-full bg-primary transition-[width] duration-300",
            complete && "bg-accent",
          )}
          style={{ width: `${completion.percent}%` }}
        />
      </div>
      {!compact && (
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {complete
            ? "Every required information item for this configuration has been added. Still review your preview before publishing."
            : "Counts only the information items required for this state and business type. Missing items can be filled later; the preview labels any sample placeholders clearly."}
        </p>
      )}
    </div>
  );
}
