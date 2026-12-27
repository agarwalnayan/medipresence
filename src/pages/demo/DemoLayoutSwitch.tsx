import { lazy, Suspense } from "react";
import type { ComponentType, LazyExoticComponent } from "react";
import { useDemoSite } from "../../context/DemoSiteContext";
import type { TemplateId } from "../../config/types";
import { RouteFallback } from "../../components/shared/RouteFallback";

// One lazy chunk per layout / template family. Only the layout selected by the
// active configuration is downloaded, so clinic, laboratory and diagnostic
// routes never fetch the pharmacy layout (cart provider, drawer, etc.), and
// pharmacy routes never fetch the practice layouts.
const LAYOUTS: Record<TemplateId, LazyExoticComponent<ComponentType>> = {
  pharmacy: lazy(() => import("../../layouts/PharmacyLayout")),
  clinic: lazy(() => import("../../layouts/ClinicLayout")),
  laboratory: lazy(() => import("../../layouts/LaboratoryLayout")),
  diagnostic: lazy(() => import("../../layouts/DiagnosticLayout")),
};

/** Renders the layout named by the active configuration (one layout per business type). */
export function DemoLayoutSwitch() {
  const { config } = useDemoSite();
  const Layout = LAYOUTS[config.layout];
  return (
    <Suspense fallback={<RouteFallback label="Loading website preview…" />}>
      <Layout />
    </Suspense>
  );
}
