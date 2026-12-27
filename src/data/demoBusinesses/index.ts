import type { BusinessTypeId, StateCode } from "../../config/types";
import { MH_DEMO_BUSINESSES } from "./maharashtra";
import { UP_DEMO_BUSINESSES } from "./up";
import type { DemoBusiness } from "./types";

export * from "./types";
export * from "./catalogues";

const DEMO_BUSINESSES: Record<string, DemoBusiness> = {
  ...UP_DEMO_BUSINESSES,
  ...MH_DEMO_BUSINESSES,
};

export function getDemoBusinessById(id: string): DemoBusiness {
  const business = DEMO_BUSINESSES[id];
  if (!business) {
    throw new Error(`No demo business registered for id "${id}"`);
  }
  return business;
}

export function getDemoBusiness(state: StateCode, businessType: BusinessTypeId): DemoBusiness {
  return getDemoBusinessById(`${state.toLowerCase()}-${businessType}`);
}

export function getAllDemoBusinesses(): DemoBusiness[] {
  return Object.values(DEMO_BUSINESSES);
}
