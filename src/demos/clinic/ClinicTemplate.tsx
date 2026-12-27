import { useState } from "react";
import { CalendarCheck, Clock, IndianRupee, Stethoscope, UserRound, Info, Phone, CheckCircle2 } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";
import { PracticeHero } from "../../components/demo/PracticeHero";
import { AboutSection } from "../../components/demo/AboutSection";
import { ContactSection } from "../../components/demo/ContactSection";
import { PractitionerTableSection } from "../../components/demo/PractitionerTableSection";
import { RateTableSection } from "../../components/demo/RateTableSection";
import { RegistrationSection, PatientRightsSection } from "../../components/demo/ClinicalTransparencySections";
import { SiteSection } from "../../components/shared/SiteSection";
import { SampleNotice } from "../../components/shared/SampleNotice";
import { CLINIC_SERVICES, CLINIC_RATE_LIST, formatRate } from "../../data/demoBusinesses/catalogues";

/**
 * Clinic template. Every section is gated on the modules enabled by the
 * current state configuration, so the Uttar Pradesh and Maharashtra clinic
 * previews share one layout but never show a module that is switched off.
 */
export default function ClinicTemplate() {
  const { business, config } = useDemoSite();
  const has = (id: string) => (config.modules as string[]).includes(id);
  const practitioners = business.practitioners ?? [];

  const primaryAnchor = has("doctor-profiles")
    ? "doctor-profiles"
    : has("specialities")
      ? "specialities"
      : has("consultation-info")
        ? "consultation-info"
        : undefined;

  return (
    <>
      <PracticeHero primaryAnchor={primaryAnchor} />

      {has("about") && <AboutSection />}

      {has("doctor-profiles") && (
        <SiteSection
          id="doctor-profiles"
          eyebrow="Our doctors"
          title="Meet the team"
          intro="Every doctor at the clinic, with their role, qualifications and the areas they treat. Qualifications and registration numbers are sample entries."
          tone="muted"
        >
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {practitioners.map((doctor) => (
              <li
                key={doctor.name}
                className="flex h-full flex-col rounded-xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-primary"
                  >
                    <UserRound className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-foreground">{doctor.name}</h3>
                    <p className="text-sm font-medium text-primary">{doctor.role}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{doctor.qualification}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${doctor.name} specialities`}>
                  {doctor.specialities.map((speciality) => (
                    <li
                      key={speciality}
                      className="rounded-full border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                    >
                      {speciality}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  {has("appointment-enquiry") ? (
                    <a
                      href="#appointment-enquiry"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      Enquire about an appointment
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call to book
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <SampleNotice>
              The doctors shown are fictional. Replace their names, qualifications, registration
              numbers and specialities with verified details before publishing.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("qualifications-registrations") && (
        <PractitionerTableSection
          id="qualifications-registrations"
          eyebrow="Qualifications & registration"
          title="Doctors' qualifications and council registrations"
          intro="The same team, presented as a quick-reference table of qualifications and registration numbers for patients who want to check credentials before booking."
        />
      )}

      {has("specialities") && (
        <SiteSection
          id="specialities"
          eyebrow="Specialities & services"
          title="What we treat"
          intro="Consultation services offered at the clinic. Each card explains what the visit covers and how long it usually takes."
          tone={has("doctor-profiles") ? "white" : "muted"}
        >
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CLINIC_SERVICES.map((service) => (
              <li
                key={service.id}
                className="flex h-full flex-col rounded-xl border border-border bg-white p-6 shadow-sm"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-foreground">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <dt className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Typical visit
                    </dt>
                    <dd className="font-medium text-foreground">{service.duration}</dd>
                  </div>
                  {has("service-rates") && (
                    <div className="flex items-center gap-1.5">
                      <dt className="inline-flex items-center gap-1.5">
                        <IndianRupee className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        Sample fee
                      </dt>
                      <dd className="font-medium text-foreground">{formatRate(service.rate)}</dd>
                    </div>
                  )}
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            Service descriptions, durations and any sample fees are fictional demonstration content.
            They are general information, not medical advice.
          </p>
        </SiteSection>
      )}

      {has("service-rates") && (
        <RateTableSection
          id="service-rates"
          eyebrow="Rates"
          title="Consultation & procedure rates"
          intro="Common consultation and procedure charges, so you know what to expect before you visit."
          rows={CLINIC_RATE_LIST.map((row) => ({
            name: row.name,
            rate: String(row.rate),
            note: row.note,
          }))}
        />
      )}

      {has("consultation-info") && business.consultation && (
        <SiteSection
          id="consultation-info"
          eyebrow="Consultation"
          title="Before you visit"
          intro="Timings, fees and what to bring so your consultation goes smoothly."
          tone={has("specialities") || has("service-rates") ? "muted" : "white"}
        >
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-foreground">Consultation timings</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {business.consultation.timings}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <IndianRupee className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-foreground">Consultation fee</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {business.consultation.fee}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Fees vary by doctor and speciality. Ask at reception or call before your visit.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-foreground">Booking your visit</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {business.consultation.bookingNote}
              </p>
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
              >
                Call {business.phone}
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h3 className="text-base font-semibold text-foreground">What to bring</h3>
              <ul className="mt-3 space-y-2.5">
                {business.consultation.bringAlong.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-dashed border-border bg-secondary/60 p-6">
              <h3 className="flex items-start gap-2 text-base font-semibold text-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Online consultation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {business.consultation.telemedicineNote}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <SampleNotice>
              Timings, fees and preparation notes are sample content for a fictional clinic.
              Replace them with verified details before publishing.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("appointment-enquiry") && <AppointmentEnquirySection />}

      {has("registration-details") && <RegistrationSection />}

      {has("patient-rights-billing") && <PatientRightsSection />}

      {has("contact") && <ContactSection />}
    </>
  );
}

const TIME_SLOTS = ["Morning (9 AM – 1 PM)", "Evening (5 PM – 8:30 PM)", "Sunday morning"];

/**
 * Frontend-only appointment enquiry form. It does not transmit or store
 * anything: submitting clears the fields and shows a confirmation that the
 * demonstration did not send any details.
 */
function AppointmentEnquirySection() {
  const { business, config } = useDemoSite();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <SiteSection
      id="appointment-enquiry"
      eyebrow="Appointments"
      title="Enquire about an appointment"
      intro="Tell us who you would like to see and when suits you. In this demonstration nothing is sent or stored — the form only shows how an enquiry would look."
      tone="white"
    >
      <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-foreground">Prefer to call?</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Reception can confirm a slot straight away during opening hours. Online enquiry forms
            are best for non-urgent requests.
          </p>
          <a
            href={`tel:${business.phone.replace(/\s/g, "")}`}
            className="mt-4 inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Phone className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
            Call reception · {business.phone}
          </a>
          <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>For a medical emergency, call your nearest emergency department — do not use this form.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>This demonstration form has no backend: nothing leaves your browser.</span>
            </li>
          </ul>
          <p className="mt-5 rounded-lg border border-dashed border-border bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Proposed disclosure context:</span>{" "}
            {config.state === "MH"
              ? "Maharashtra's 2026 Clinical Establishments Bill proposes publishing establishment information on an existing website; it is not presented here as a duty to create a website."
              : "Uttar Pradesh has no verified website-specific appointment-form rule; this is a commercial feature."}
          </p>
        </div>

        <div className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            autoComplete="off"
            aria-describedby="appointment-demo-note"
            className="rounded-xl border border-border bg-white p-6 shadow-sm md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="appt-name" className="mb-1.5 block text-sm font-medium text-foreground">
                  Full name
                </label>
                <input
                  id="appt-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="appt-phone" className="mb-1.5 block text-sm font-medium text-foreground">
                  Phone number
                </label>
                <input
                  id="appt-phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="appt-doctor" className="mb-1.5 block text-sm font-medium text-foreground">
                  Doctor
                </label>
                <select
                  id="appt-doctor"
                  name="doctor"
                  defaultValue=""
                  className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="" disabled>
                    No preference
                  </option>
                  {(business.practitioners ?? []).map((doctor) => (
                    <option key={doctor.name} value={doctor.name}>
                      {doctor.name} — {doctor.role}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="appt-slot" className="mb-1.5 block text-sm font-medium text-foreground">
                  Preferred time
                </label>
                <select
                  id="appt-slot"
                  name="slot"
                  defaultValue={TIME_SLOTS[0]}
                  className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="appt-note" className="mb-1.5 block text-sm font-medium text-foreground">
                  Reason for visit <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <textarea
                  id="appt-note"
                  name="note"
                  rows={3}
                  placeholder="Briefly describe your concern — please do not include detailed medical history."
                  className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <CalendarCheck className="mr-2 h-4 w-4" aria-hidden="true" />
              Send appointment enquiry (demo)
            </button>

            <p id="appointment-demo-note" className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Demonstration only: submitting this form does not send, save or share your details. No
              appointment is booked. Please call the clinic to confirm a slot.
            </p>

            <div role="status" aria-live="polite" className="mt-4">
              {submitted && (
                <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm leading-relaxed text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    Nothing was sent — this is a demonstration form and your details were cleared
                    from the page. To book, please call{" "}
                    <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="font-semibold text-primary hover:underline">
                      {business.phone}
                    </a>
                    .
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="mt-6">
        <SampleNotice>
          This appointment enquiry form is a frontend demonstration. In a live website it would
          need a secure, consent-based way to deliver enquiries; this project intentionally has no
          backend, database or patient-record storage.
        </SampleNotice>
      </div>
    </SiteSection>
  );
}
