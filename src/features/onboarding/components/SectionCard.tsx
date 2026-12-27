import type { ReactNode } from "react";
import { cn } from "../../../components/ui/cn";

/**
 * Card wrapper for one onboarding section. The `id` doubles as an in-page
 * anchor used by dashboard "Edit" links (e.g. `details#licence`).
 */
export function SectionCard({
  id,
  title,
  description,
  children,
  className,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "scroll-mt-24 rounded-xl border border-border bg-white p-5 shadow-sm md:p-6",
        className,
      )}
    >
      <div className="mb-4">
        <h2 id={`${id}-heading`} className="text-lg font-bold text-foreground md:text-xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}
