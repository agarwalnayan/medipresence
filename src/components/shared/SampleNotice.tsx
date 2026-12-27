import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { cn } from "../ui/cn";

/**
 * Clearly labels content as sample / demonstration information. Used wherever
 * a field would hold a real licence, registration, credential or legal text.
 */
export function SampleNotice({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-2.5 rounded-lg border border-dashed border-border bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground",
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <p>
        {children ?? (
          <>
            <span className="font-semibold text-foreground">Sample information</span> — replace
            with verified business details. This demonstration does not claim legal compliance or
            government approval.
          </>
        )}
      </p>
    </div>
  );
}
