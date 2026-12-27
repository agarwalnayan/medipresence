import { isValidHexColor } from "../model/colors";
import { cn } from "../../../components/ui/cn";

/**
 * Brand colour picker with a hex input for exact values. Invalid hex values are
 * kept in the input so the owner can finish typing, while the preview and
 * swatch fall back to the last valid colour.
 */
export function ColorField({
  id,
  label,
  value,
  fallback,
  onChange,
  error,
  helpId,
}: {
  id: string;
  label: string;
  value: string;
  fallback: string;
  onChange: (value: string) => void;
  error?: string;
  helpId?: string;
}) {
  const valid = isValidHexColor(value);
  const swatch = valid ? value : fallback;

  return (
    <div>
      <div className="flex items-center gap-3">
        <input
          id={id}
          type="color"
          value={swatch}
          onChange={(event) => onChange(event.target.value.toUpperCase())}
          aria-label={`${label} colour picker`}
          className="h-10 w-12 cursor-pointer rounded-lg border border-border bg-white p-1 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value.toUpperCase())}
          placeholder={fallback}
          maxLength={7}
          spellCheck={false}
          aria-label={`${label} hex value`}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={helpId}
          className={cn(
            "w-32 rounded-lg border bg-white px-3 py-2 font-mono text-sm uppercase text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            error ? "border-destructive" : "border-border",
          )}
        />
        <span
          aria-hidden="true"
          className="hidden h-9 w-9 rounded-full border border-border shadow-sm sm:block"
          style={{ backgroundColor: swatch }}
        />
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
