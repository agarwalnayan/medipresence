import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useDemoSite } from "../../context/DemoSiteContext";
import type { ModuleId } from "../../config/types";

/**
 * Renders a pharmacy page only when its module is enabled for the current
 * configuration (e.g. `/weekly-stock` exists only in Uttar Pradesh, `/stock`
 * only in Maharashtra). Otherwise the visitor is returned to the demo home.
 */
export function RequireModule({ module, children }: { module: ModuleId; children: ReactNode }) {
  const { config } = useDemoSite();
  if (!config.modules.includes(module)) {
    return <Navigate to={config.path} replace />;
  }
  return <>{children}</>;
}

/** Renders a pharmacy-only page for the matching business type; otherwise back to demo home. */
export function PharmacyOnly({ children }: { children: ReactNode }) {
  const { config } = useDemoSite();
  if (config.businessType !== "pharmacy") {
    return <Navigate to={config.path} replace />;
  }
  return <>{children}</>;
}

/** Pharmacy page gated on both business type and an enabled module. */
export function PharmacyModule({ module, children }: { module: ModuleId; children: ReactNode }) {
  return (
    <PharmacyOnly>
      <RequireModule module={module}>{children}</RequireModule>
    </PharmacyOnly>
  );
}

/** Any unknown sub-path inside a demo website returns to that demo's home. */
export function RedirectToDemoHome() {
  const { config } = useDemoSite();
  return <Navigate to={config.path} replace />;
}
