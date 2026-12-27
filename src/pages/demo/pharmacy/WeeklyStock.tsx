import { Link } from "react-router-dom";
import { CalendarClock, RefreshCw, Phone, ShieldAlert } from "lucide-react";
import { useDemoSite } from "../../../context/DemoSiteContext";
import { StockTable } from "../../../components/pharmacy/StockTable";
import { stockCounts } from "../../../components/pharmacy/stockCounts";
import { SampleNotice } from "../../../components/shared/SampleNotice";
import { cn } from "../../../components/ui/cn";

const SUMMARY_TONES = {
  available: "border-accent/30 bg-accent/10 text-accent-foreground",
  limited: "border-amber-300 bg-amber-50 text-amber-900",
  unavailable: "border-destructive/30 bg-destructive/10 text-destructive",
} as const;

export default function PharmacyWeeklyStock() {
  const { business, config, basePath } = useDemoSite();
  const snapshot = business.stock;

  if (!snapshot) {
    return (
      <div className="container py-20">
        <h1 className="text-3xl font-bold text-foreground">Weekly stock details</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Sample information — replace with verified business details. No weekly stock statement
          has been added to this demonstration yet.
        </p>
      </div>
    );
  }

  const counts = stockCounts(snapshot);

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
              Weekly stock details
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              A week-wise statement of which products are available at {business.name}. Published
              as part of the Uttar Pradesh pharmacy website configuration, with the date the list
              was last refreshed shown openly.
            </p>
          </div>

          {/* Last-updated panel */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-white p-5 shadow-sm md:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Stock statement
                  </p>
                  <p className="mt-1 text-lg font-bold text-foreground">{snapshot.weekLabel}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  Last updated: {snapshot.updatedOn}
                </span>
              </div>
              <p className="mt-4 flex items-start gap-2 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {snapshot.nextUpdateDue}. {config.updatePolicy}
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Summary
              </p>
              <dl className="mt-3 space-y-2">
                {(
                  [
                    ["available", "Available", counts.available],
                    ["limited", "Limited packs", counts.limited],
                    ["unavailable", "Not available", counts.unavailable],
                  ] as const
                ).map(([key, label, value]) => (
                  <div key={key} className="flex items-center justify-between text-sm">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd>
                      <span
                        className={cn(
                          "inline-flex min-w-8 justify-center rounded-full border px-2 py-0.5 text-xs font-semibold",
                          SUMMARY_TONES[key],
                        )}
                      >
                        {value}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[11px] text-muted-foreground">
                {counts.total} products in this sample statement
              </p>
            </div>
          </div>

          <div className="mt-8">
            <StockTable snapshot={snapshot} basePath={basePath} />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SampleNotice>
                This is a sample weekly stock statement for a fictional pharmacy. Product names,
                availability, notes and dates are illustrative and must be replaced with the
                store&apos;s actual verified stock position before publishing. Stock changes
                through the day — call the store to confirm before travelling.
              </SampleNotice>
            </div>
            <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                Confirm before you visit
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Call{" "}
                <a
                  href={`tel:${business.phone.replace(/\s/g, "")}`}
                  className="font-medium text-primary hover:underline"
                >
                  {business.phone}
                </a>{" "}
                or{" "}
                <Link to={`${basePath}/about`} className="font-medium text-primary hover:underline">
                  visit the store
                </Link>{" "}
                during opening hours.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-dashed border-amber-400 bg-amber-50/60 p-5">
            <h2 className="flex items-center gap-2 text-base font-semibold text-amber-950">
              <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
              How this fits the Uttar Pradesh pharmacy website directive
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-amber-950/90">
              The directive dated 1 October 2026 expects weekly stock details and regular website
              updates to be published on a pharmacy&apos;s website. This page demonstrates both:
              a week-wise stock statement and a visible last-updated date, with a stated refresh
              schedule. The directive&apos;s circular text and enforcement details are pending
              verification — last reviewed 2026-12-26. Nothing here is legal advice.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              <Link to={`${basePath}/licence-details`} className="text-primary hover:underline">
                Drug licence details
              </Link>
              <Link to={`${basePath}/pharmacist-details`} className="text-primary hover:underline">
                Appointed pharmacist details
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
