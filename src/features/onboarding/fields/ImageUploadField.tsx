import { useId, useRef, useState } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];

/**
 * Local-only image picker. The chosen file is read with FileReader inside the
 * browser and kept as a data URL in the in-memory project; it is never
 * transmitted, uploaded or written to persistent storage.
 */
export function ImageUploadField({
  id,
  value,
  fileName,
  onChange,
  shape = "square",
  previewLabel = "Selected image",
}: {
  id: string;
  value: string;
  fileName: string;
  onChange: (dataUrl: string, fileName: string) => void;
  shape?: "square" | "portrait";
  previewLabel?: string;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | undefined>();

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Choose a PNG, JPG or WebP image.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("That image is larger than 2 MB. Choose a smaller file.");
      return;
    }
    setError(undefined);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result, file.name);
      }
    };
    reader.onerror = () => setError("The image could not be read in this browser. Try another file.");
    reader.readAsDataURL(file);
  };

  const remove = () => {
    onChange("", "");
    setError(undefined);
    if (inputRef.current) inputRef.current.value = "";
  };

  const previewClass =
    shape === "portrait"
      ? "h-36 w-28 rounded-lg border border-border bg-secondary object-cover"
      : "h-20 w-20 rounded-lg border border-border bg-secondary object-cover";

  return (
    <div>
      <div className="flex flex-wrap items-start gap-4">
        {value ? (
          <img src={value} alt={`${previewLabel}: ${fileName || "uploaded image"}`} className={previewClass} />
        ) : (
          <span
            aria-hidden="true"
            className={`flex items-center justify-center rounded-lg border border-dashed border-border bg-secondary text-muted-foreground ${
              shape === "portrait" ? "h-36 w-28" : "h-20 w-20"
            }`}
          >
            <ImagePlus className="h-6 w-6" />
          </span>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <label
              htmlFor={inputId}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-border bg-white px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-secondary focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
            >
              <Upload className="mr-2 h-4 w-4" aria-hidden="true" />
              {value ? "Replace image" : "Choose image"}
              <input
                ref={inputRef}
                id={inputId}
                type="file"
                accept={ACCEPTED_TYPES.join(",")}
                className="sr-only"
                onChange={(event) => handleFile(event.target.files?.[0])}
              />
            </label>
            {value && (
              <button
                type="button"
                onClick={remove}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Trash2 className="mr-2 h-4 w-4" aria-hidden="true" />
                Remove
              </button>
            )}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {fileName ? (
              <>
                <span className="font-medium text-foreground">{fileName}</span> — stored only in this
                browser tab. Never uploaded.
              </>
            ) : (
              "PNG, JPG or WebP up to 2 MB. Stored only in this browser tab. Never uploaded."
            )}
          </p>
          {(error) && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {error}
            </p>
          )}
        </div>
      </div>
      <span id={id} className="sr-only">
        {previewLabel}
      </span>
    </div>
  );
}
