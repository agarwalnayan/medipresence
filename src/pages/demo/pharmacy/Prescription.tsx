import { Link } from "react-router-dom";
import { Phone, Clock, MapPin, FileText, ShieldCheck, Store, Ban, ListChecks } from "lucide-react";
import { useDemoSite } from "../../../context/DemoSiteContext";
import { SampleNotice } from "../../../components/shared/SampleNotice";

const BRING_ALONG = [
  "Your doctor's original prescription, clearly showing the doctor's name and registration details where available.",
  "A list of any other medicines you currently take, including supplements, so the pharmacist can check for interactions.",
  "Photo ID and your contact details so the store can reach you about your prescription if needed.",
];

const AT_THE_STORE = [
  {
    title: "Hand over your prescription",
    body: "Our pharmacist reads the prescription, checks the dose and duration, and confirms what is available at the store.",
  },
  {
    title: "Ask questions before you leave",
    body: "The pharmacist explains how and when to take each medicine, refill limits, and what to do if you miss a dose.",
  },
  {
    title: "Substitution only with your doctor's advice",
    body: "If a prescribed medicine is unavailable, the pharmacist will discuss options with you. Some medicines can only be changed on the prescribing doctor's advice.",
  },
  {
    title: "Schedule H and H1 medicines",
    body: "Certain medicines can only be sold against a valid prescription and are dispensed in store only, with records kept as required by the Drugs and Cosmetics Rules, 1945.",
  },
];

export default function PharmacyPrescription() {
  const { business, config, basePath } = useDemoSite();
  const isUp = config.state === "UP";
  const hasWeeklyStock = config.modules.includes("weekly-stock");

  return (
    <div className="flex flex-col bg-background text-foreground">
      <section className="py-8">
        <div className="container">
          <Link
            to={basePath}
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>

          <div className="max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              Prescription information
            </p>
            <h1 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">
              Prescription-only medicines are handled in store, never online.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              This page explains how a prescription is dispensed at {business.name}, and what this
              website deliberately does not do. It does not take prescription uploads or online
              orders.
            </p>
          </div>

          {/* What this website does not do */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                What this website does not do
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {[
                  "No prescription upload — there is no file picker or upload form anywhere on this website.",
                  "No transmission — prescriptions are never sent through the website to the store or to anyone else.",
                  "No storage — no prescription images, patient details or medical records are saved.",
                  "No online sale of prescription-only medicines and no payment collection.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <Ban className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <SampleNotice />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-primary/5 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                <Store className="h-5 w-5 text-primary" aria-hidden="true" />
                How to get a prescription dispensed
              </h2>
              <ol className="space-y-4">
                {[
                  "Bring your doctor's prescription to the store during opening hours.",
                  "The appointed pharmacist checks the prescription and prepares your medicines.",
                  "Pay at the counter and collect your medicines with clear directions.",
                ].map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                For repeat medicines, check stock first or call the store. The pharmacist will tell
                you whether the prescribed medicine is available in the strength and pack written on
                your prescription.
              </p>
            </div>
          </div>

          {/* At the store */}
          <div className="mt-14">
            <h2 className="mb-6 text-2xl font-bold text-foreground">What happens at the counter</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {AT_THE_STORE.map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <h3 className="flex items-start gap-2 text-base font-semibold text-foreground">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bring along */}
          <div className="mt-14 grid gap-8 rounded-2xl border border-border bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-foreground">
                <ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />
                What to bring to the store
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {BRING_ALONG.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
                <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
                Helpful links
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Want to know whether a medicine is at the store before you travel?{" "}
                {hasWeeklyStock
                  ? "Check this week's stock statement or call the pharmacist."
                  : "Check stock availability or call the pharmacist."}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-primary">
                {hasWeeklyStock && (
                  <Link to={`${basePath}/weekly-stock`} className="hover:underline">
                    Weekly stock details
                  </Link>
                )}
                {config.modules.includes("stock-visibility") && (
                  <Link to={`${basePath}/stock`} className="hover:underline">
                    Stock availability
                  </Link>
                )}
                <Link to={`${basePath}/catalogue`} className="hover:underline">
                  Browse medicines
                </Link>
                {config.modules.includes("licence-details") && (
                  <Link to={`${basePath}/licence-details`} className="hover:underline">
                    Licence details
                  </Link>
                )}
              </div>
              {isUp && (
                <p className="rounded-lg border border-dashed border-border bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                  Uttar Pradesh pharmacies publish licence, pharmacist and weekly stock details on
                  their website. This demonstration shows sample entries for each — replace them with
                  verified business details before going live.
                </p>
              )}
            </div>
          </div>

          {/* Contact strip */}
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-foreground">Call the pharmacist</p>
                <a
                  href={`tel:${business.phone.replace(/\s/g, "")}`}
                  className="text-sm text-primary hover:underline"
                >
                  {business.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-foreground">Store hours</p>
                <p className="text-sm text-muted-foreground">
                  {business.hours.map((entry) => `${entry.days}: ${entry.time}`).join(" · ")}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-foreground">Store</p>
                <p className="text-sm text-muted-foreground">
                  {business.addressLine1}, {business.addressLine2}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
