import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Phone, CheckCircle, AlertCircle } from "lucide-react";
import { CONTACT, generateWhatsAppUrl } from "../config/contact";
import { STATES, getStateByCode, getStateBySlug } from "../config/states";
import { BUSINESS_TYPES, BUSINESS_TYPE_BY_ID, isBusinessTypeId } from "../config/businessTypes";
import type { BusinessTypeId, StateCode } from "../config/types";

interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  state: StateCode | "";
  businessType: BusinessTypeId | "";
  existingWebsite: string;
  message: string;
}

type EnquiryErrors = Partial<Record<keyof EnquiryForm, string>>;

const FIELD_IDS: Record<keyof EnquiryForm, string> = {
  name: "contact-name",
  email: "contact-email",
  phone: "contact-phone",
  businessName: "contact-business-name",
  state: "contact-state",
  businessType: "contact-business-type",
  existingWebsite: "contact-existing-website",
  message: "contact-message",
};

const FIELD_ORDER: (keyof EnquiryForm)[] = [
  "name",
  "email",
  "phone",
  "businessName",
  "state",
  "businessType",
  "existingWebsite",
  "message",
];

/**
 * Resolves the `state` query parameter from a demo CTA. Accepts the state
 * slug ("up"/"mh"), code ("UP"/"MH") or name ("uttar-pradesh"/"maharashtra").
 */
function stateFromQuery(value: string): StateCode | "" {
  const normalised = value.trim().toLowerCase();
  if (!normalised) return "";
  const bySlug = getStateBySlug(normalised);
  if (bySlug) return bySlug.code;
  const byName = STATES.find(
    (item) => item.name.toLowerCase().replace(/\s+/g, "-") === normalised,
  );
  return byName?.code ?? "";
}

function businessTypeFromQuery(value: string): BusinessTypeId | "" {
  const normalised = value.trim().toLowerCase();
  return isBusinessTypeId(normalised) ? normalised : "";
}

function buildEnquiryData(form: EnquiryForm, urlState: string, urlBusinessType: string) {
  const state = form.state ? getStateByCode(form.state) : undefined;
  const businessType = form.businessType ? BUSINESS_TYPE_BY_ID[form.businessType] : undefined;
  const fromDemo =
    stateFromQuery(urlState) !== "" && businessTypeFromQuery(urlBusinessType) !== "";

  return {
    contactName: form.name.trim(),
    businessName: form.businessName.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    state: state?.name ?? "",
    businessType: businessType?.name ?? "",
    existingWebsite: form.existingWebsite.trim(),
    requirements: form.message.trim(),
    sourceDemo:
      fromDemo && state && businessType
        ? `MediPresence demo — ${state.name} ${businessType.name}`
        : CONTACT.sourceLabel,
  };
}

function validateForm(form: EnquiryForm): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!form.name.trim()) errors.name = "Full name is required.";

  if (!form.email.trim()) errors.email = "Email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Enter a valid email address.";

  const phoneDigits = form.phone.replace(/\D/g, "");
  if (!form.phone.trim()) errors.phone = "Phone number is required.";
  else if (!/^[+()\-\s\d]{7,20}$/.test(form.phone.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15)
    errors.phone = "Enter a valid phone number with 7–15 digits.";

  if (!form.businessName.trim()) errors.businessName = "Business name is required.";

  if (!form.state) errors.state = "Please select your state.";

  if (!form.businessType) errors.businessType = "Please select a business type.";
  else if (!isBusinessTypeId(form.businessType))
    errors.businessType = "Please select a valid business type.";

  if (!form.message.trim()) errors.message = "Please tell us about your requirement.";
  else if (form.message.trim().length < 10)
    errors.message = "Please provide a few more details (at least 10 characters).";

  return errors;
}

const inputBaseClass =
  "mt-1.5 block w-full rounded-lg border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function fieldClass(hasError: boolean) {
  return `${inputBaseClass} ${
    hasError
      ? "border-destructive hover:border-destructive"
      : "border-border hover:border-muted-foreground"
  }`;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    document.title = "Contact — MediPresence";
  }, [searchParams]);

  const urlState = useMemo(() => searchParams.get("state") ?? "", [searchParams]);
  const urlBusinessType = useMemo(() => searchParams.get("businessType") ?? "", [searchParams]);
  const contextKey = `${urlState}\u0000${urlBusinessType}`;

  const [form, setForm] = useState<EnquiryForm>(() => ({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    state: stateFromQuery(urlState),
    businessType: businessTypeFromQuery(urlBusinessType),
    existingWebsite: "",
    message: "",
  }));
  const [syncedContextKey, setSyncedContextKey] = useState(contextKey);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState<"idle" | "opened" | "fallback">("idle");
  const [whatsappUrl, setWhatsAppUrl] = useState("");

  // Keep the prefilled selection in sync when the query changes while the page
  // stays mounted (for example from demo links or browser back/forward).
  if (syncedContextKey !== contextKey) {
    setSyncedContextKey(contextKey);
    setForm((prev) => ({
      ...prev,
      state: stateFromQuery(urlState),
      businessType: businessTypeFromQuery(urlBusinessType),
    }));
    setSubmitAttempted(false);
    setStatus("idle");
    setWhatsAppUrl("");
  }

  const errors = validateForm(form);
  const showError = (key: keyof EnquiryForm): string | undefined =>
    submitAttempted ? errors[key] : undefined;

  const handleChange = (key: keyof EnquiryForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const result = validateForm(form);
    const firstInvalid = FIELD_ORDER.find((key) => result[key]);
    if (firstInvalid) {
      window.requestAnimationFrame(() => {
        const element = document.getElementById(FIELD_IDS[firstInvalid]);
        element?.focus();
        element?.scrollIntoView({ block: "center", behavior: "smooth" });
      });
      return;
    }

    const enquiryData = buildEnquiryData(form, urlState, urlBusinessType);
    const url = generateWhatsAppUrl(enquiryData);
    setWhatsAppUrl(url);

    const openedWindow = window.open(url, "_blank");
    if (openedWindow) {
      openedWindow.opener = null;
      setStatus("opened");
    } else {
      setStatus("fallback");
    }
  };

  const resetFormStatus = () => {
    setSubmitAttempted(false);
    setStatus("idle");
  };

  const prefilledFromDemo =
    stateFromQuery(urlState) !== "" && businessTypeFromQuery(urlBusinessType) !== "";

  return (
    <section className="section">
      <div className="container">
        <h1 className="mb-4 text-2xl font-bold text-primary">Get in touch</h1>
        <p className="mb-6 text-muted-foreground">
          Interested in a website for your healthcare business? Share
          your details and we will contact you via WhatsApp.
        </p>
        <div className="space-y-4">
          <a
            href={`${CONTACT.waBaseUrl}/${CONTACT.whatsappNumber.replace(/^\+/, "")}`}
            className="flex items-start gap-3 text-sm text-muted-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="mt-0.5 shrink-0">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
            </span>
            <div>
              <div className="text-xs font-semibold text-foreground">WhatsApp us</div>
              <div className="text-muted-foreground">{CONTACT.whatsappNumber}</div>
            </div>
          </a>
        </div>

        <Card className="max-w-lg w-full">
          <CardContent className="pt-6 md:pt-8 pb-6 md:pb-8">
            {status === "opened" && (
              <div className="mb-4 p-4 rounded-lg bg-green-100 text-green-900">
                <p className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2 shrink-0" aria-hidden="true" />
                  WhatsApp opened in a new tab
                </p>
                <p className="text-sm">
                  Review the prefilled message in WhatsApp and press <strong>Send</strong> to
                  submit your enquiry. Until you press Send, MediPresence has not received
                  your enquiry.
                </p>
                <Button variant="outline" onClick={resetFormStatus} className="w-auto mt-2">
                  Send another enquiry
                </Button>
              </div>
            )}

            {status === "fallback" && (
              <div className="mb-4 p-4 rounded-lg bg-destructive/10 text-destructive">
                <p>
                  <AlertCircle className="h-4 w-4 mr-2" aria-hidden="true" />
                  Could not open WhatsApp automatically
                </p>
                <p className="text-sm">
                  Your browser may have blocked the new tab. Use the link below to open
                  WhatsApp, review the prefilled message, and press <strong>Send</strong> to
                  submit your enquiry.
                </p>
                <p className="text-sm mt-2">
                  <a
                    href={whatsappUrl}
                    className="underline font-medium text-destructive hover:text-foreground"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open WhatsApp manually
                  </a>
                </p>
                <p className="text-xs opacity-80 mt-2">
                  Copy the link below and open it in WhatsApp to submit your enquiry.
                </p>
                <Button variant="outline" onClick={resetFormStatus} className="w-auto mt-2">
                  Send another enquiry
                </Button>
              </div>
            )}

            {status === "idle" && (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <CardHeader>
                  <CardTitle className="text-lg">Enquiry form</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Fields marked optional can be left blank. This is a frontend demonstration —
                    no data is stored or sent anywhere. Your message will be prefilled in
                    WhatsApp for you to review and send.
                  </p>
                </CardHeader>
                {prefilledFromDemo && (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Your state and business type have been prefilled from the demo you were
                    viewing. You can change them below.
                  </p>
                )}
                <input type="hidden" name="capturedState" value={urlState} aria-hidden="true" />
                <input type="hidden" name="capturedBusinessType" value={urlBusinessType} aria-hidden="true" />
                <div className="space-y-4">
                  <div>
                    <label htmlFor={FIELD_IDS.name} className="text-xs font-medium text-foreground">
                      Full name
                    </label>
                    <input
                      id={FIELD_IDS.name}
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      aria-invalid={Boolean(showError("name"))}
                      aria-describedby={showError("name") ? `${FIELD_IDS.name}-error` : undefined}
                      className={fieldClass(Boolean(showError("name")))}
                    />
                    {showError("name") && (
                      <p id={`${FIELD_IDS.name}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                        {showError("name")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.email} className="text-xs font-medium text-foreground">
                      Email address
                    </label>
                    <input
                      id={FIELD_IDS.email}
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      aria-invalid={Boolean(showError("email"))}
                      aria-describedby={showError("email") ? `${FIELD_IDS.email}-error` : undefined}
                      className={fieldClass(Boolean(showError("email")))}
                    />
                    {showError("email") && (
                      <p id={`${FIELD_IDS.email}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                        {showError("email")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.phone} className="text-xs font-medium text-foreground">
                      Phone number
                    </label>
                    <input
                      id={FIELD_IDS.phone}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      aria-invalid={Boolean(showError("phone"))}
                      aria-describedby={showError("phone") ? `${FIELD_IDS.phone}-error` : undefined}
                      className={fieldClass(Boolean(showError("phone")))}
                    />
                    {showError("phone") && (
                      <p id={`${FIELD_IDS.phone}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                        {showError("phone")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.businessName} className="text-xs font-medium text-foreground">
                      Business name
                    </label>
                    <input
                      id={FIELD_IDS.businessName}
                      name="businessName"
                      autoComplete="organization"
                      value={form.businessName}
                      onChange={(e) => handleChange("businessName", e.target.value)}
                      aria-invalid={Boolean(showError("businessName"))}
                      aria-describedby={showError("businessName") ? `${FIELD_IDS.businessName}-error` : undefined}
                      className={fieldClass(Boolean(showError("businessName")))}
                    />
                    {showError("businessName") && (
                      <p id={`${FIELD_IDS.businessName}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                        {showError("businessName")}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={FIELD_IDS.state} className="text-xs font-medium text-foreground">
                        State
                      </label>
                      <select
                        id={FIELD_IDS.state}
                        name="state"
                        value={form.state}
                        onChange={(e) => handleChange("state", e.target.value)}
                        aria-invalid={Boolean(showError("state"))}
                        aria-describedby={showError("state") ? `${FIELD_IDS.state}-error` : undefined}
                        className={fieldClass(Boolean(showError("state")))}
                      >
                        <option value="">Select your state</option>
                        {STATES.map((state) => (
                          <option key={state.code} value={state.code}>
                            {state.name}
                          </option>
                        ))}
                      </select>
                      {showError("state") && (
                        <p id={`${FIELD_IDS.state}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                          {showError("state")}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor={FIELD_IDS.businessType} className="text-xs font-medium text-foreground">
                        Business type
                      </label>
                      <select
                        id={FIELD_IDS.businessType}
                        name="businessType"
                        value={form.businessType}
                        onChange={(e) => handleChange("businessType", e.target.value)}
                        aria-invalid={Boolean(showError("businessType"))}
                        aria-describedby={showError("businessType") ? `${FIELD_IDS.businessType}-error` : undefined}
                        className={fieldClass(Boolean(showError("businessType")))}
                      >
                        <option value="">Select a business type</option>
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type.id} value={type.id}>
                            {type.name}
                          </option>
                        ))}
                      </select>
                      {showError("businessType") && (
                        <p id={`${FIELD_IDS.businessType}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                          {showError("businessType")}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.existingWebsite} className="text-xs font-medium text-foreground">
                      Existing website <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id={FIELD_IDS.existingWebsite}
                      name="existingWebsite"
                      type="url"
                      inputMode="url"
                      autoComplete="url"
                      placeholder="https://"
                      value={form.existingWebsite}
                      onChange={(e) => handleChange("existingWebsite", e.target.value)}
                      className={fieldClass(false)}
                    />
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.message} className="text-xs font-medium text-foreground">
                      Website requirements
                    </label>
                    <textarea
                      id={FIELD_IDS.message}
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="How can we help you? Tell us about your requirements for the website, including any state-specific disclosures, services, or content you need."
                      aria-invalid={Boolean(showError("message"))}
                      aria-describedby={showError("message") ? `${FIELD_IDS.message}-error` : undefined}
                      className={fieldClass(Boolean(showError("message")))}
                    />
                    {showError("message") && (
                      <p id={`${FIELD_IDS.message}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                        {showError("message")}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    This is a frontend demonstration. Your information will be prefilled in
                    WhatsApp. No data is transmitted to a backend.
                  </p>
                </div>
                <Button type="submit" className="w-full mt-6">
                  Send via WhatsApp
                </Button>
              </form>
            )}

            {status === "fallback" && whatsappUrl && (
              <div className="mt-4 p-3 rounded bg-secondary/30 text-xs text-secondary-foreground overflow-x-auto">
                <strong>WhatsApp message URL:</strong>
                <code className="block rounded-sm bg-white p-2 mt-1 break-all">
                  {whatsappUrl}
                </code>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
