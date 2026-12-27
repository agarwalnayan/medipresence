import { useMemo } from "react";
import type { ReactNode } from "react";
import type { WebsiteConfiguration } from "../config/types";
import { getStateByCode } from "../config/states";
import { BUSINESS_TYPE_BY_ID } from "../config/businessTypes";
import { getFooterInfoItems, getNavItems } from "../config/navigation";
import { getDemoBusinessById } from "../data/demoBusinesses";
import { DemoSiteContext, type DemoSiteValue } from "./DemoSiteContext";

export function DemoSiteProvider({
  config,
  children,
}: {
  config: WebsiteConfiguration;
  children: ReactNode;
}) {
  const value = useMemo<DemoSiteValue>(() => {
    const state = getStateByCode(config.state);
    const business = getDemoBusinessById(config.demoBusinessId);

    return {
      config,
      business,
      state,
      businessType: BUSINESS_TYPE_BY_ID[config.businessType],
      basePath: config.path,
      previewPath: config.path,
      planPath: `/plan/${state.slug}/${config.businessType}`,
      changeBusinessPath: `/build/${state.slug}`,
      changeStatePath: "/build",
      navItems: getNavItems(config, state.slug),
      footerInfoItems: getFooterInfoItems(config, state.slug),
    };
  }, [config]);

  return <DemoSiteContext.Provider value={value}>{children}</DemoSiteContext.Provider>;
}
