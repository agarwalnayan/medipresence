/** Stable DOM id for an onboarding field key (used by labels and error focus). */
export function fieldDomId(key: string): string {
  return `field-${key.replace(/[^a-zA-Z0-9]+/g, "-")}`;
}
