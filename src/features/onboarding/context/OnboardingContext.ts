import { createContext, useContext } from "react";
import type { WebsiteConfiguration } from "../../../config/types";
import type { WebsiteProject } from "../model/types";

export interface OnboardingContextValue {
  /** The single in-memory website project for this demo session. */
  project: WebsiteProject | null;
  /**
   * Creates an empty project for the selected configuration when there is no
   * project yet, or when the visitor has moved to a different state/business
   * type. The existing project is kept when the configuration matches, so the
   * owner never repeats their state / business-type selection.
   */
  ensureProject: (config: WebsiteConfiguration) => void;
  /** Applies a typed update and recalculates completion from the matrix. */
  updateProject: (mutator: (project: WebsiteProject) => WebsiteProject) => void;
  /** Clears the current project (in-memory only). */
  resetProject: () => void;
}

export const OnboardingContext = createContext<OnboardingContextValue | undefined>(undefined);

export function useOnboarding(): OnboardingContextValue {
  const value = useContext(OnboardingContext);
  if (!value) {
    throw new Error("useOnboarding must be used inside <OnboardingProvider>");
  }
  return value;
}
