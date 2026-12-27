import { useDemoSite } from "../../context/DemoSiteContext";
import { SiteSection } from "../shared/SiteSection";
import { SampleNotice } from "../shared/SampleNotice";

export interface RateRow {
  name: string;
  detail?: string;
  rate: string;
  note?: string;
}

/**
 * Reusable rate-list table. Used by the clinic (`service-rates`), the
 * laboratory (`investigation-rates`) and the diagnostic centre
 * (`service-rates`).
 */
export function RateTableSection({
  id,
  eyebrow,
  title,
  intro,
  rows,
  footnote,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  rows: RateRow[];
  footnote?: string;
}) {
  const { state } = useDemoSite();
  // In the Maharashtra configurations the rate list doubles as one of the
  // proposed Clinical Establishments Bill disclosures; show that context there.
  const showBillNote = state.code === "MH";

  return (
    <SiteSection id={id} eyebrow={eyebrow} title={title} intro={intro} tone="muted">
      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        {/* Desktop table */}
        <table className="hidden w-full text-left text-sm md:table">
          <caption className="sr-only">{title} — sample rates</caption>
          <thead className="border-b border-border bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">
                {id === "investigation-rates" ? "Test / package" : "Service"}
              </th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">
                Sample rate (₹)
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Notes
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.name} className="align-top">
                <th scope="row" className="px-5 py-3.5 font-medium text-foreground">
                  {row.name}
                  {row.detail && (
                    <span className="mt-0.5 block text-xs font-normal leading-relaxed text-muted-foreground">
                      {row.detail}
                    </span>
                  )}
                </th>
                <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold text-foreground">
                  {row.rate}
                </td>
                <td className="px-5 py-3.5 text-xs leading-relaxed text-muted-foreground">
                  {row.note ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile cards */}
        <ul className="divide-y divide-border md:hidden">
          {rows.map((row) => (
            <li key={row.name} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">{row.name}</p>
                <p className="shrink-0 text-sm font-bold text-foreground">₹{row.rate}</p>
              </div>
              {row.detail && (
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{row.detail}</p>
              )}
              {row.note && (
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{row.note}</p>
              )}
            </li>
          ))}
        </ul>
      </div>

      {showBillNote && (
        <p className="mt-4 rounded-lg border border-dashed border-amber-400 bg-amber-50/60 px-4 py-3 text-xs leading-relaxed text-amber-950">
          <span className="font-semibold">Proposed disclosure, pending legal verification:</span> the
          Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 proposes that
          clinical establishments publish their service / investigation rate list. The Bill has
          passed both Houses, but assent and commencement have not been verified — treat this list
          as a sample template rather than an operative obligation. Confirm scope with the issuing
          authority. Last reviewed 2026-12-26.
        </p>
      )}

      <div className="mt-5">
        <SampleNotice>
          {footnote ??
            "Rates shown are fictional sample values for demonstration only. Replace them with the business's actual verified rate list, including any applicable notes on inclusions and exclusions."}
        </SampleNotice>
      </div>
    </SiteSection>
  );
}
