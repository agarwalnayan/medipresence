import type { DemoStockSnapshot, SampleStockStatus } from "../../data/demoBusinesses/types";

/** Counts the sample stock lines by availability status. */
export function stockCounts(snapshot: DemoStockSnapshot) {
  const count = (status: SampleStockStatus) =>
    snapshot.entries.filter((entry) => entry.status === status).length;
  return {
    available: count("available"),
    limited: count("limited"),
    unavailable: count("unavailable"),
    total: snapshot.entries.length,
  };
}
