import { Link } from "react-router-dom";
import { FileCheck2, Info, MapPin, Building2, ShieldAlert } from "lucide-react";
import { useDemoSite } from "../../../context/DemoSiteContext";
import { SampleNotice } from "../../../components/shared/SampleNotice";

export default function PharmacyLicenceDetails() {
  const { business, config, basePath } = useDemoSite();
  const licence = business.licence;
  const isUp = config.state === "UP";

  const rows = [
    { label: "Pharmacy name", value: business.name },
    {
      label: "Drug licence number",
      value: licence?.licenceNumber,
    },
    { label: "Licence holder name", value: licence?.licenceHolderName },
    { label: "Licensed premises address", value: licence?.licensedPremises },
    { label: "Issuing authority", value: licence?.issuingAuthority },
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
              Drug licence details
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {isUp
                ? "The pharmacy name, drug licence number, licence holder name and licensed premises address published for visitors, as part of the Uttar Pradesh pharmacy website configuration."
                : "The pharmacy name, drug licence number, licence holder name and licensed premises address for this standalone retail pharmacy. Published as good practice — no Maharashtra website mandate is claimed for retail chemists."}
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                <div className="flex items-center gap-3 border-b border-border bg-secondary px-6 py-4">
                  <FileCheck2 className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h2 className="font-semibold text-foreground">Licence record</h2>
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
                    Every entry above is fictional sample content for demonstration. Replace each
                    field with the details printed on the pharmacy's actual drug licence before
                    publishing. This page does not claim legal compliance or regulatory approval.
                  </SampleNotice>
                </div>
              </div>

              {isUp && (
                <div className="mt-6 rounded-xl border border-dashed border-amber-400 bg-amber-50/60 p-5">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-amber-950">
                    <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                    Offline duty: show the website URL / QR code at the premises
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-amber-950/90">
                    The Uttar Pradesh pharmacy website directive also expects the website address
                    (and a scannable QR code) to be displayed at the licensed premises. That is a
                    shop-counter duty, not a website module — this preview cannot show it, so keep
                    it on your launch checklist.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-amber-900/80">
                    Requirement classification is pending verification against the published
                    circular. Last reviewed 2026-12-26. Not legal advice.
                  </p>
                </div>
              )}
            </div>

            <aside className="space-y-5">
              <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h2 className="flex items-center gap-2 font-semibold text-foreground">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  Licensed premises
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {licence?.licensedPremises ?? business.addressLine2}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Opening hours:{" "}
                  {business.hours.map((entry) => `${entry.days}, ${entry.time}`).join("; ")}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-secondary p-6">
                <h2 className="flex items-center gap-2 font-semibold text-foreground">
                  <Building2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  Related information
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-primary">
                  {config.modules.includes("pharmacist-details") && (
                    <li>
                      <Link to={`${basePath}/pharmacist-details`} className="hover:underline">
                        Appointed pharmacist details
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
                  {config.modules.includes("stock-visibility") && (
                    <li>
                      <Link to={`${basePath}/stock`} className="hover:underline">
                        Stock availability
                      </Link>
                    </li>
                  )}
                  <li>
                    <Link to={`${basePath}/about`} className="hover:underline">
                      About {business.name}
                    </Link>
                  </li>
                </ul>
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  Licence details should be refreshed whenever the licence is renewed, amended or
                  transferred.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
