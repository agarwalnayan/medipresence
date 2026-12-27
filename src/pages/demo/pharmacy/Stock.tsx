import { Link } from "react-router-dom";
import { RefreshCw, Phone, CalendarClock } from "lucide-react";
import { useDemoSite } from "../../../context/DemoSiteContext";
import { StockTable } from "../../../components/pharmacy/StockTable";
import { stockCounts } from "../../../components/pharmacy/stockCounts";
import { SampleNotice } from "../../../components/shared/SampleNotice";

/**
 * "Stock availability" module — enabled for the Maharashtra retail pharmacy
 * configuration. Shows a regularly refreshed stock snapshot. This is a
 * commercial feature, not a claimed Maharashtra website mandate.
 */
export default function PharmacyStock() {
  const { business, config, basePath } = useDemoSite();
  const snapshot = business.stock;

  if (!snapshot) {
    return (
      <div className="container py-20">
        <h1 className="text-3xl font-bold text-foreground">Stock availability</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Sample information — replace with verified business details. No stock snapshot has been
          added to this demonstration yet.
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
              Stock availability
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Which products are available at {business.name} right now. Keeping this list current
              is good commercial practice for a standalone retail chemist — no Maharashtra-specific
              website disclosure rule is claimed for it.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-white p-5 shadow-sm md:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Stock status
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
                <span>{snapshot.nextUpdateDue}.</span>
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                At a glance
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Available</dt>
                  <dd className="font-semibold text-foreground">{counts.available}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Limited packs</dt>
                  <dd className="font-semibold text-foreground">{counts.limited}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Not available</dt>
                  <dd className="font-semibold text-foreground">{counts.unavailable}</dd>
                </div>
              </dl>
              <p className="mt-3 text-[11px] text-muted-foreground">
                {counts.total} products in this sample snapshot
              </p>
            </div>
          </div>

          <div className="mt-8">
            <StockTable snapshot={snapshot} basePath={basePath} />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SampleNotice>
                This stock snapshot is sample content for a fictional pharmacy. Availability,
                notes and dates are illustrative and must be replaced with the store&apos;s actual
                verified stock position before publishing. Stock can change during the day — call
                the store to confirm before travelling.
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
                during opening hours. Refreshing policy: {config.updatePolicy}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
