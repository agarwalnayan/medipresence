import { Link } from "react-router-dom";
import { UserRoundCheck, Phone, Info, BadgeCheck } from "lucide-react";
import { useDemoSite } from "../../../context/DemoSiteContext";
import { SampleNotice } from "../../../components/shared/SampleNotice";

export default function PharmacyPharmacistDetails() {
  const { business, config, basePath } = useDemoSite();
  const pharmacist = business.pharmacist;
  const isUp = config.state === "UP";

  const rows = [
    { label: "Appointed pharmacist", value: pharmacist?.name },
    { label: "Registration number", value: pharmacist?.registrationNumber },
    { label: "Qualification", value: pharmacist?.qualification },
    { label: "Registering council", value: pharmacist?.council },
    { label: "Usual timings at the store", value: pharmacist?.timings },
  ];

  return (
    <div className="flex flex-col bg-background text-foreground">
      <section className="py-8 md:py-12">
        <div className="container">
          <Link
            to={basePath}
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>

          <div className="max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {business.stateName} · Pharmacy information
            </p>
            <h1 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">
              Appointed pharmacist
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {isUp
                ? "The appointed pharmacist's name, registration number and photograph, published for visitors as part of the Uttar Pradesh pharmacy website configuration."
                : "The pharmacist appointed for this standalone retail pharmacy. Published as good practice — no Maharashtra website mandate is claimed for retail chemists."}
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Photo card */}
            <div className="lg:col-span-1">
              <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                <div className="flex flex-col items-center px-6 py-10 text-center">
                  {/* Deliberately a placeholder, never a real person's photograph */}
                  <div
                    role="img"
                    aria-label="Sample photo placeholder for the appointed pharmacist — not a real person"
                    className="flex h-44 w-36 items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary"
                  >
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <UserRoundCheck className="h-12 w-12" aria-hidden="true" />
                      <span className="px-3 text-[11px] font-semibold uppercase tracking-wider">
                        Sample photo placeholder
                      </span>
                    </div>
                  </div>
                  <p className="mt-5 text-lg font-bold text-foreground">
                    {pharmacist?.name ?? "Sample information — replace with verified business details."}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {pharmacist?.qualification ?? "Appointed pharmacist"}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Sample entry — not a real person
                  </span>
                </div>
                <div className="border-t border-border bg-background px-6 py-4">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {pharmacist?.photoNote ??
                      "Sample photo placeholder — replace with the appointed pharmacist's photograph."}
                  </p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                <div className="flex items-center gap-3 border-b border-border bg-secondary px-6 py-4">
                  <UserRoundCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h2 className="font-semibold text-foreground">Pharmacist record</h2>
                </div>
                <dl className="divide-y divide-border">
                  {rows.map((row) => (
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
                <div className="border-t border-border bg-background px-6 py-4">
                  <SampleNotice>
                    The pharmacist shown on this page is fictional. Replace the name, registration
                    number, qualification and photograph with those of the pharmacist actually
                    appointed for the premises. A photograph should only be published with that
                    person&apos;s consent.
                  </SampleNotice>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-secondary p-5">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                    Speak to the pharmacist
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Call{" "}
                    <a
                      href={`tel:${business.phone.replace(/\s/g, "")}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {business.phone}
                    </a>{" "}
                    during store hours, or visit the counter with your prescription.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-secondary p-5">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <Info className="h-4 w-4 text-primary" aria-hidden="true" />
                    Related information
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm font-medium text-primary">
                    {config.modules.includes("licence-details") && (
                      <li>
                        <Link to={`${basePath}/licence-details`} className="hover:underline">
                          Drug licence details
                        </Link>
                      </li>
                    )}
                    {config.modules.includes("weekly-stock") && (
                      <li>
                        <Link to={`${basePath}/weekly-stock`} className="hover:underline">
                          Weekly stock details
                        </Link>
                      </li>
                    )}
                    {config.modules.includes("prescription-info") && (
                      <li>
                        <Link to={`${basePath}/prescription`} className="hover:underline">
                          Prescription information
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
