import type { ReactNode } from "react";
import { cn } from "../ui/cn";

/**
 * Consistent on-page section used by the clinic, laboratory and diagnostic
 * templates. `id` is the module id so navigation anchors stay configuration-driven.
 */
export function SiteSection({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "white",
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  tone?: "white" | "muted";
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "scroll-mt-20 border-b border-border py-16 md:py-20",
        tone === "muted" ? "bg-secondary" : "bg-background",
        className,
      )}
    >
      <div className="container">
        <div className="mb-10 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {eyebrow}
            </p>
          )}
          <h2 id={`${id}-heading`} className="text-2xl font-bold text-foreground md:text-3xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{intro}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
