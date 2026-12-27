/**
 * Minimal, accessible loading state shown while a lazily loaded route chunk
 * (marketing page, demo layout or business template) is being fetched.
 */
export function RouteFallback({ label = "Loading…" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="container flex min-h-[40vh] items-center justify-center py-16 text-sm text-muted-foreground"
    >
      {label}
    </div>
  );
}
