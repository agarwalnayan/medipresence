import { ShieldAlert, FileText, IndianRupee, MessageSquareText, ScrollText } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";
import { SiteSection } from "../shared/SiteSection";
import { SampleNotice } from "../shared/SampleNotice";
import { LAST_VERIFIED } from "../../config/requirements/verification";

/**
 * Transparency sections tied to the Maharashtra Clinical Establishments
 * (Registration and Regulation) Bill, 2026. Every section carries an explicit
 * "proposed — pending verification of assent and commencement" notice so the
 * sample content is never mistaken for operative law.
 */

export function PendingBillNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-start gap-3 rounded-lg border border-dashed border-amber-400 bg-amber-50/60 px-4 py-3 text-xs leading-relaxed text-amber-950">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>
        <span className="font-semibold">Proposed disclosure — pending legal verification.</span>{" "}
        {children}{" "}
        <span className="whitespace-nowrap">Last reviewed {LAST_VERIFIED}.</span>
      </p>
    </div>
  );
}

/** `registration-details` module (clinic / laboratory / diagnostic in MH). */
export function RegistrationSection() {
  const { business } = useDemoSite();
  const registration = business.registration;

  return (
    <SiteSection
      id="registration-details"
      eyebrow="Transparency"
      title="Registration details"
      intro="The clinical establishment's registration record, shown as a sample of the information the Maharashtra Bill proposes to make public."
      tone="white"
    >
      <PendingBillNotice>
        The Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 proposes
        that clinical establishments publish their registration details. The Bill has passed both
        Houses; assent and commencement have not been verified, so this module is a template and
        not a statement that registration is currently required in this form.
      </PendingBillNotice>

      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-border bg-secondary px-6 py-4">
          <ScrollText className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 className="font-semibold text-foreground">Establishment registration record</h3>
        </div>
        <dl className="divide-y divide-border">
          {[
            { label: "Establishment name", value: business.name },
            { label: "Registration number", value: registration?.number },
            { label: "Registering authority", value: registration?.authority },
            { label: "Validity", value: registration?.validUntil },
          ].map((row) => (
            <div key={row.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {row.label}
              </dt>
              <dd className="break-words text-sm leading-relaxed text-foreground">
                {row.value ?? "Sample information — replace with verified business details."}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-5">
        <SampleNotice>
          The registration number, authority and validity dates above are fictional sample entries.
          Replace them with the establishment&apos;s actual verified registration details before
          publishing. Nothing on this page claims government approval.
        </SampleNotice>
      </div>
    </SiteSection>
  );
}

/** `patient-rights-billing` module (clinic / laboratory / diagnostic in MH). */
export function PatientRightsSection() {
  const { business } = useDemoSite();
  const charter = business.patientRights;

  return (
    <SiteSection
      id="patient-rights-billing"
      eyebrow="Transparency"
      title="Patient rights & billing"
      intro="A sample patient-rights charter and billing transparency statement that an establishment would adapt and publish in its own words."
      tone="white"
    >
      <PendingBillNotice>
        The Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 proposes
        that clinical establishments make patient rights and billing information public. Assent and
        commencement have not been verified; the text below is a generic sample charter, not legal
        text and not legal advice.
      </PendingBillNotice>

      {charter ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
              Your rights as a patient
            </h3>
            <ul className="mt-4 space-y-3">
              {charter.rights.map((right) => (
                <li key={right} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{right}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                <IndianRupee className="h-5 w-5 text-primary" aria-hidden="true" />
                Billing transparency
              </h3>
              <ul className="mt-4 space-y-3">
                {charter.billing.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-secondary p-6">
              <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
                <MessageSquareText className="h-5 w-5 text-primary" aria-hidden="true" />
                Raise a concern
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{charter.grievance}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Also shown at the reception desk (sample practice). Replace this with the
                establishment&apos;s verified grievance officer details.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <SampleNotice>
          Sample information — replace with verified business details. No patient-rights charter
          has been added to this demonstration yet.
        </SampleNotice>
      )}

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{charter?.intro}</p>
    </SiteSection>
  );
}
