import type { RequirementItem } from "../types";

/**
 * Date on which the requirements in this folder were last reviewed and edited.
 * Update this whenever the matrix is re-verified.
 */
export const LAST_VERIFIED = "2026-12-26";

/** Note attached to instruments that could not be checked against a primary source. */
export const PRIMARY_SOURCE_UNAVAILABLE_NOTE =
  "Primary instrument text, reference number and commencement details could not be independently retrieved during this desk review. Confirm scope, exemptions and deadlines with the issuing authority or a qualified professional before relying on it.";

/** Note attached to long-standing statutes reviewed from desk knowledge. */
export const DESK_VERIFIED_NOTE =
  "Long-standing statutory requirement, reviewed from desk knowledge on the last-verified date; re-confirm the current text and any amendments before relying on it.";

export function withVerification(
  item: Omit<RequirementItem, "lastVerified" | "verification"> &
    Partial<Pick<RequirementItem, "verification">>,
): RequirementItem {
  return {
    ...item,
    lastVerified: LAST_VERIFIED,
    verification: item.verification ?? "pending-verification",
  };
}
