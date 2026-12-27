import { Clock, FileText, ScanLine, ShieldAlert, Wrench } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";
import { PracticeHero } from "../../components/demo/PracticeHero";
import { AboutSection } from "../../components/demo/AboutSection";
import { ContactSection } from "../../components/demo/ContactSection";
import { PractitionerTableSection } from "../../components/demo/PractitionerTableSection";
import { RateTableSection } from "../../components/demo/RateTableSection";
import { RegistrationSection, PatientRightsSection } from "../../components/demo/ClinicalTransparencySections";
import { SiteSection } from "../../components/shared/SiteSection";
import { SampleNotice } from "../../components/shared/SampleNotice";
import {
  DIAGNOSTIC_PREP_GENERAL_NOTES,
  DIAGNOSTIC_SERVICES,
  formatRate,
} from "../../data/demoBusinesses/catalogues";

/**
 * Diagnostic centre template. Sections are gated on the modules enabled in
 * the current configuration (UP or MH).
 */
export default function DiagnosticTemplate() {
  const { business, config } = useDemoSite();
  const has = (id: string) => (config.modules as string[]).includes(id);

  const primaryAnchor = has("imaging-services")
    ? "imaging-services"
    : has("service-rates")
      ? "service-rates"
      : undefined;

  return (
    <>
      <PracticeHero primaryAnchor={primaryAnchor} />

      {has("about") && <AboutSection />}

      {has("imaging-services") && (
        <SiteSection
          id="imaging-services"
          eyebrow="Imaging & diagnostics"
          title="Services at our centre"
          intro="Scans and diagnostic procedures offered, with a plain-language description of what each study looks at and how long it usually takes."
          tone="muted"
        >
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DIAGNOSTIC_SERVICES.map((service) => (
              <li
                key={service.id}
                className="flex h-full flex-col rounded-xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <ScanLine className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground">
                    {service.modality}
                  </span>
                </div>
                <h3 className="text-base font-semibold leading-snug text-foreground">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>

                <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
                  <div>
                    <dt className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Duration
                    </dt>
                    <dd className="mt-1 text-foreground">{service.duration}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-muted-foreground">
                      Sample rate
                    </dt>
                    <dd className="mt-1 font-bold text-foreground">{formatRate(service.rate)}</dd>
                  </div>
                </dl>
                {has("preparation-instructions") && (
                  <a
                    href="#preparation-instructions"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Preparation for this scan
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <SampleNotice>
              Services, durations and sample rates are fictional demonstration content. Availability
              of a particular scan depends on the centre&apos;s equipment and the radiologist&apos;s
              advice — confirm when you call.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("scan-info") && (
        <SiteSection
          id="scan-info"
          eyebrow="Scan information"
          title="What each scan involves"
          intro="A quick comparison of duration, report timing and important notes for every scan offered at the centre."
          tone="white"
        >
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
            {/* Desktop table */}
            <table className="hidden w-full text-left text-sm md:table">
              <caption className="sr-only">Scan duration, report timing and notes</caption>
              <thead className="border-b border-border bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Scan
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Modality
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Duration
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Report ready
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {DIAGNOSTIC_SERVICES.map((service) => (
                  <tr key={service.id} className="align-top">
                    <th scope="row" className="px-5 py-3.5 font-medium text-foreground">
                      {service.name}
                    </th>
                    <td className="px-5 py-3.5 text-muted-foreground">{service.modality}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{service.duration}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{service.reportTime}</td>
                    <td className="px-5 py-3.5 text-xs leading-relaxed text-muted-foreground">
                      {service.note ?? "Carry your prescription and previous reports."}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile cards */}
            <ul className="divide-y divide-border md:hidden">
              {DIAGNOSTIC_SERVICES.map((service) => (
                <li key={service.id} className="p-4">
                  <p className="text-sm font-semibold text-foreground">{service.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{service.modality}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-muted-foreground">Duration</dt>
                      <dd className="mt-0.5 text-foreground">{service.duration}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-muted-foreground">Report ready</dt>
                      <dd className="mt-0.5 text-foreground">{service.reportTime}</dd>
                    </div>
                  </dl>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {service.note ?? "Carry your prescription and previous reports."}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid gap-4">
            <p className="flex items-start gap-2.5 rounded-lg border border-dashed border-border bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Report timings are typical sample estimates. Complex studies may take longer, and
                the radiologist may ask for additional views or a comparison with older scans.
              </span>
            </p>
            <SampleNotice>
              Scan descriptions and timings are sample content for a fictional diagnostic centre
              and are not medical advice. Replace them with verified details before publishing.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("preparation-instructions") && (
        <SiteSection
          id="preparation-instructions"
          eyebrow="Before your visit"
          title="Preparation instructions"
          intro="What to do before each scan, so your study is not delayed or repeated. Follow your doctor's instructions first."
          tone="muted"
        >
          <ul className="grid gap-5 md:grid-cols-2">
            {DIAGNOSTIC_SERVICES.map((service) => (
              <li key={service.id} className="flex h-full flex-col rounded-xl border border-border bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="min-w-0 break-words text-base font-semibold text-foreground">
                    {service.name}
                  </h3>
                  <span className="shrink-0 rounded-full border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground">
                    {service.modality}
                  </span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {service.preparation.map((instruction) => (
                    <li key={instruction} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
                {service.note && (
                  <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
                    <span className="font-semibold">Important:</span> {service.note}
                  </p>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border border-border bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-foreground">General notes for every visit</h3>
            <ul className="mt-3 space-y-2.5">
              {DIAGNOSTIC_PREP_GENERAL_NOTES.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <SampleNotice>
              Preparation instructions are general sample guidance for a fictional centre. Always
              follow the specific instructions given by your doctor and the centre&apos;s staff.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("service-rates") && (
        <RateTableSection
          id="service-rates"
          eyebrow="Rates"
          title="Service rates"
          intro="Scan-wise sample rates so you can plan your visit. Rates for contrast studies or additional views may differ."
          rows={DIAGNOSTIC_SERVICES.map((service) => ({
            name: service.name,
            detail: `${service.modality} · Duration: ${service.duration}`,
            rate: formatRate(service.rate),
            note: service.note ? "See note in Scan information" : "Sample rate",
          }))}
        />
      )}

      {has("centre-details") && business.centreDetails && (
        <SiteSection
          id="centre-details"
          eyebrow="About the centre"
          title="Centre details & credentials"
          intro={business.centreDetails.intro}
          tone="muted"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                <Wrench className="h-5 w-5 text-primary" aria-hidden="true" />
                Equipment at the centre
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {business.centreDetails.equipment.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Equipment entries are sample content for a fictional centre.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
                Credentials & registrations
              </h3>
              <dl className="mt-4 space-y-4">
                {business.centreDetails.credentials.map((credential) => (
                  <div key={credential.label} className="rounded-lg border border-border bg-background px-4 py-3">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {credential.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-foreground">
                      {credential.value}
                    </dd>
                    <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{credential.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-5">
            <SampleNotice>
              Equipment, credentials and registration placeholders are fictional sample entries.
              Add an accreditation or registration only if the centre actually holds a current,
              verifiable one. PCPNDT registration applies where ultrasound or prenatal diagnostics
              are offered; AERB registration applies to radiation-emitting equipment.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("practitioner-details") && (
        <PractitionerTableSection
          id="practitioner-details"
          eyebrow="Our team"
          title="Radiologists & practitioner credentials"
          intro="The radiologists associated with the centre, with their qualifications and council registration numbers."
        />
      )}

      {has("registration-details") && <RegistrationSection />}

      {has("patient-rights-billing") && <PatientRightsSection />}

      {has("contact") && <ContactSection />}
    </>
  );
}
