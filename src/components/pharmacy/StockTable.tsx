import { Link } from "react-router-dom";
import { CheckCircle2, AlertCircle, XCircle } from "lucide-react";
import { PRODUCTS } from "../../data/pharmacy";
import type { DemoStockSnapshot, SampleStockStatus } from "../../data/demoBusinesses/types";
import { cn } from "../ui/cn";

const STATUS_META: Record<
  SampleStockStatus,
  { label: string; badgeClass: string; Icon: typeof CheckCircle2 }
> = {
  available: {
    label: "Available",
    badgeClass: "border-accent/30 bg-accent/10 text-accent-foreground",
    Icon: CheckCircle2,
  },
  limited: {
    label: "Limited",
    badgeClass: "border-amber-300 bg-amber-50 text-amber-900",
    Icon: AlertCircle,
  },
  unavailable: {
    label: "Not available",
    badgeClass: "border-destructive/30 bg-destructive/10 text-destructive",
    Icon: XCircle,
  },
};

export function StockStatusBadge({ status }: { status: SampleStockStatus }) {
  const { label, badgeClass, Icon } = STATUS_META[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium",
        badgeClass,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

/**
 * Read-only stock table shared by the "Weekly stock details" (UP) and
 * "Stock availability" (MH) pages. Joins the snapshot with the shared product
 * catalogue so product names, packs and categories stay consistent.
 */
export function StockTable({
  snapshot,
  basePath,
}: {
  snapshot: DemoStockSnapshot;
  basePath: string;
}) {
  const rows = snapshot.entries
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      return product ? { entry, product } : undefined;
    })
    .filter((row): row is { entry: (typeof snapshot.entries)[number]; product: (typeof PRODUCTS)[number] } => Boolean(row));

  return (
    <>
      {/* Mobile / tablet: stacked cards */}
      <ul className="space-y-3 lg:hidden">
        {rows.map(({ entry, product }) => (
          <li key={entry.productId} className="rounded-lg border border-border bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  to={`${basePath}/product/${product.id}`}
                  className="font-semibold text-foreground hover:text-primary hover:underline"
                >
                  {product.name}
                </Link>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {product.pack} · {product.category}
                </p>
              </div>
              <StockStatusBadge status={entry.status} />
            </div>
            {entry.note && (
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{entry.note}</p>
            )}
          </li>
        ))}
      </ul>

      {/* Desktop: table */}
      <div className="hidden overflow-hidden rounded-xl border border-border bg-white shadow-sm lg:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">
            Product-wise stock statement with availability and sample notes
          </caption>
          <thead className="border-b border-border bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">
                Product
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Pack
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Category
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Availability
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Note
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map(({ entry, product }) => (
              <tr key={entry.productId} className="align-top">
                <th scope="row" className="px-5 py-3.5 font-medium text-foreground">
                  <Link
                    to={`${basePath}/product/${product.id}`}
                    className="hover:text-primary hover:underline"
                  >
                    {product.name}
                  </Link>
                </th>
                <td className="px-5 py-3.5 text-muted-foreground">{product.pack}</td>
                <td className="px-5 py-3.5 text-muted-foreground">{product.category}</td>
                <td className="px-5 py-3.5">
                  <StockStatusBadge status={entry.status} />
                </td>
                <td className="px-5 py-3.5 text-xs leading-relaxed text-muted-foreground">
                  {entry.note ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
