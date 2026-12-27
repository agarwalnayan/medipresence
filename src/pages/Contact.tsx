import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Phone, CheckCircle, AlertCircle } from "lucide-react";
import { CONTACT, generateWhatsAppUrl } from "../config/contact";
import { STATES } from "../config/states";

const BUSINESS_TYPES = ["pharmacy", "clinic", "laboratory", "diagnostic"];

function resolveStateName(urlState: string, businessType: string) {
  const normalised = urlState.trim().toLowerCase();
  if (normalised) {
    const state = STATES.find(
      (item) =>
        item.slug === normalised ||
        item.code.toLowerCase() === normalised ||
        item.name.toLowerCase().replace(/\s+/g, "-") === normalised,
    );
    return state?.name ?? urlState;
  }
  return businessType === "clinic" || businessType === "diagnostic"
    ? "Maharashtra"
    : "Uttar Pradesh";
}

function buildEnquiryData(form: {
  name: string;
  email: string;
  businessName: string;
  businessType: string;
  existingWebsite: string;
  message: string;
}, urlState: string, urlBusinessType: string) {
  const state = resolveStateName(urlState, form.businessType);
  return {
    contactName: form.name,
    businessName: form.businessName,
    phone: CONTACT.whatsappNumber,
    email: form.email,
    state,
    businessType: form.businessType,
    existingWebsite: form.existingWebsite,
    requirements: form.message,
    additionalMessage: form.message,
    sourceDemo: urlBusinessType,
  };
}

function validateForm(form: {
  name: string;
  email: string;
  businessName: string;
  businessType: string;
  message: string;
}) {
  const errors: Record<string, string> = {};

  if (!form.name.trim()) errors.name = "Full name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address.";
  if (!form.businessType) errors.businessType = "Please select a business type.";
  else if (!["pharmacy", "clinic", "laboratory", "diagnostic"].includes(form.businessType))
    errors.businessType = "Please select a valid business type.";
  if (!form.businessName.trim()) errors.businessName = "Business name is required.";
  if (!form.message.trim()) errors.message = "Please tell us about your requirement.";
  else if (form.message.trim().length < 10)
    errors.message = "Please provide a few more details (at least 10 characters).";

  return { valid: Object.keys(errors).length === 0, errors };
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    document.title = "Contact — MediPresence";
  }, [searchParams]);

  const urlState = useMemo(() => searchParams.get("state") ?? "", [searchParams]);
  const urlBusinessType = useMemo(() => searchParams.get("businessType") ?? "", [searchParams]);

  const [form, setForm] = useState(() => ({
    name: "",
    email: "",
    businessName: "",
    businessType: BUSINESS_TYPES.includes(urlBusinessType) ? urlBusinessType : "",
    existingWebsite: "",
    message: "",
  }));
  const [status, setStatus] = useState<"idle" | "opened" | "fallback">("idle");
  const [whatsappUrl, setWhatsAppUrl] = useState("");

  const validate = () => {
    const result = validateForm(form);
    return result.valid;
  };

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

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
                <Button variant="outline" onClick={() => setStatus("idle")} className="w-auto mt-2">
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
                <Button variant="outline" onClick={() => setStatus("idle")} className="w-auto mt-2">
                  Send another enquiry
                </Button>
              </div>
            )}

            {status === "idle" && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <CardHeader>
                  <CardTitle className="text-lg">Enquiry form</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    All fields are required. This is a frontend demonstration — no
                    data is stored or sent anywhere. Your message will be prefilled in
                    WhatsApp for you to review and send.
                  </p>
                </CardHeader>
                <input type="hidden" name="capturedState" value={urlState} aria-hidden="true" />
                <input type="hidden" name="capturedBusinessType" value={urlBusinessType} aria-hidden="true" />
                <div className="space-y-4">
                  <label className="text-xs font-medium text-foreground">
                    Full name
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => {}}
                    className="block w-full rounded-lg border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors border-border hover:border-muted-foreground"
                  />
                  <label className="text-xs font-medium text-foreground mt-4">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => {}}
                    className="block w-full rounded-lg border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors border-border hover:border-muted-foreground"
                  />
                  <label className="text-xs font-medium text-foreground mt-4">
                    Business name
                  </label>
                  <input
                    value={form.businessName}
                    onChange={(e) => handleChange("businessName", e.target.value)}
                    onBlur={() => {}}
                    className="block w-full rounded-lg border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors border-border hover:border-muted-foreground"
                  />
                  <label className="text-xs font-medium text-foreground mt-4">
                    Business type
                  </label>
                  <select
                    value={form.businessType}
                    onChange={(e) => handleChange("businessType", e.target.value)}
                    onBlur={() => {}}
                    className="block w-full rounded-lg border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors border-border hover:border-muted-foreground"
                  >
                    <option value="">Select a business type</option>
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <label className="text-xs font-medium text-foreground mt-4">
                    Existing website (optional)
                  </label>
                  <input
                    value={form.existingWebsite}
                    onChange={(e) => handleChange("existingWebsite", e.target.value)}
                    onBlur={() => {}}
                    className="block w-full rounded-lg border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors border-border hover:border-muted-foreground"
                  />
                  <label className="text-xs font-medium text-foreground mt-4">
                    Website requirements
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => {}}
                    className="block w-full rounded-lg border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors border-border hover:border-muted-foreground"
                  >
                    How can we help you? Tell us about your requirements for the website, including any state-specific disclosures, services, or content you need.
                  </textarea>
                  <p className="text-xs text-muted-foreground mt-2">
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
