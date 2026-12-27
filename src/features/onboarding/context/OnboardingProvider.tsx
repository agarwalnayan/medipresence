import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { WebsiteConfiguration } from "../../../config/types";
import { getWebsiteConfiguration } from "../../../config/websiteConfigurations";
import { createEmptyProject, recomputeProject } from "../model/project";
import type { WebsiteProject } from "../model/types";
import { OnboardingContext, type OnboardingContextValue } from "./OnboardingContext";

/**
 * Holds the current website project in React state for the lifetime of this
 * browser tab. There is no backend, database, cookie or persistent storage.
 */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<WebsiteProject | null>(null);

  const ensureProject = useCallback((config: WebsiteConfiguration) => {
    setProject((previous) => {
      if (previous && previous.previewConfiguration.configKey === config.key) return previous;
      return createEmptyProject(config);
    });
  }, []);

  const updateProject = useCallback((mutator: (project: WebsiteProject) => WebsiteProject) => {
    setProject((previous) => {
      if (!previous) return previous;
      const config = getWebsiteConfiguration(previous.state, previous.businessType);
      const next = mutator(previous);
      return recomputeProject(
        { ...next, updatedAt: new Date().toISOString() },
        config,
      );
    });
  }, []);

  const resetProject = useCallback(() => {
    setProject(null);
  }, []);

  const value = useMemo<OnboardingContextValue>(
    () => ({ project, ensureProject, updateProject, resetProject }),
    [project, ensureProject, updateProject, resetProject],
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}
