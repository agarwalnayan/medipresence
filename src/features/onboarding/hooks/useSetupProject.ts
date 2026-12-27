import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { findWebsiteConfigurationByPath } from "../../../config/websiteConfigurations";
import type { WebsiteConfiguration } from "../../../config/types";
import type { WebsiteProject } from "../model/types";
import { useOnboarding } from "../context/OnboardingContext";

/** Resolves `:stateSlug` / `:businessType` URL params to the shared configuration. */
export function useSetupConfig(): WebsiteConfiguration | undefined {
  const { stateSlug, businessType } = useParams<{ stateSlug: string; businessType: string }>();
  return findWebsiteConfigurationByPath(stateSlug, businessType);
}

/**
 * Makes sure the onboarding context holds a project for the active
 * configuration and returns it. The effect only creates a project when none
 * exists for this state + business type, so returning to onboarding keeps all
 * previously entered data.
 */
export function useEnsuredProject(config: WebsiteConfiguration | undefined): WebsiteProject | null {
  const { project, ensureProject } = useOnboarding();

  useEffect(() => {
    if (config) ensureProject(config);
  }, [config, ensureProject]);

  if (!config || !project) return null;
  return project.previewConfiguration.configKey === config.key ? project : null;
}
