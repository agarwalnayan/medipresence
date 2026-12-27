import { Navigate, Outlet, useParams } from "react-router-dom";
import { DemoSiteProvider } from "../../context/DemoSiteProvider";
import { findWebsiteConfigurationByPath } from "../../config/websiteConfigurations";
import { DemoLayoutSwitch } from "./DemoLayoutSwitch";

/**
 * Parent route for `/demo/:stateSlug/:businessType`. Resolves the URL to one of
 * the eight website configurations and provides it to every layout and page
 * below. Unknown state / business-type combinations are sent back to the
 * selection flow instead of rendering a broken preview.
 */
const LEGACY_BUSINESS_SLUGS = ["pharmacy", "clinic", "laboratory", "diagnostic"];

export default function DemoSiteRoute() {
  const { stateSlug, businessType } = useParams<{ stateSlug: string; businessType: string }>();

  // Old industry-first deep links such as `/demo/pharmacy/catalogue` or
  // `/demo/clinic/anything` have no state. Remember the business type and send
  // the visitor to state selection instead.
  const legacySlug = stateSlug?.toLowerCase();
  if (legacySlug && LEGACY_BUSINESS_SLUGS.includes(legacySlug)) {
    return <Navigate to={`/build?business=${legacySlug}`} replace />;
  }

  const config = findWebsiteConfigurationByPath(stateSlug, businessType);

  if (!config) {
    return <Navigate to="/build" replace />;
  }

  return (
    <DemoSiteProvider config={config}>
      <Outlet />
    </DemoSiteProvider>
  );
}

/** Layout selected for the configuration: `config.layout` drives the switch. */
export function DemoLayoutRoute() {
  return <DemoLayoutSwitch />;
}
