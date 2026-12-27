import { cn } from "../../../components/ui/cn";

type TextControlKind = "text" | "textarea" | "email" | "tel" | "url";

const INPUT_TYPE: Record<Exclude<TextControlKind, "textarea">, string> = {
  text: "text",
  email: "email",
  tel: "tel",
  url: "url",
};

/**
 * Plain text control for onboarding scalar fields. It is intentionally simple:
 * validation messages are supplied by the caller so they stay consistent with
 * the shared validators.
 */
export function TextControl({
  id,
  kind,
  value,
  onChange,
  onBlur,
  placeholder,
  helpId,
  error,
  autoComplete,
  rows = 3,
  mono = false,
}: {
  id: string;
  kind: TextControlKind;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  helpId?: string;
  error?: boolean;
  autoComplete?: string;
  rows?: number;
  mono?: boolean;
}) {
  const baseClass = cn(
    "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    error ? "border-destructive" : "border-border",
    mono && "font-mono text-xs",
  );

  if (kind === "textarea") {
    return (
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={rows}
        aria-invalid={error || undefined}
        aria-describedby={helpId}
        className={cn(baseClass, "resize-y leading-relaxed")}
      />
    );
  }

  return (
    <input
      id={id}
      type={INPUT_TYPE[kind]}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onBlur={onBlur}
      placeholder={placeholder}
      autoComplete={autoComplete ?? "off"}
      aria-invalid={error || undefined}
      aria-describedby={helpId}
      className={baseClass}
    />
  );
}
