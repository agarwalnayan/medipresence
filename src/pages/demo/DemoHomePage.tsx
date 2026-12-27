import { lazy, useEffect } from "react";
import { useDemoSite } from "../../context/DemoSiteContext";

// One lazy chunk per business template. Only the template named by the active
// configuration is downloaded for this demo route.
const PharmacyHome = lazy(() => import("./pharmacy/Home"));
const ClinicTemplate = lazy(() => import("../../demos/clinic/ClinicTemplate"));
const LaboratoryTemplate = lazy(() => import("../../demos/laboratory/LaboratoryTemplate"));
const DiagnosticTemplate = lazy(() => import("../../demos/diagnostic/DiagnosticTemplate"));

/**
 * Index page of a demo website. The template named by the configuration is
 * rendered — pharmacy uses its multi-page layout, while the clinic, laboratory
 * and diagnostic templates are composed of configuration-gated sections on one
 * page with in-page anchors.
 */
export default function DemoHomePage() {
  const { config, business, businessType, state } = useDemoSite();

  useEffect(() => {
    document.title = `${business.name} — ${state.name} ${businessType.name} demo | MediPresence`;
  }, [business.name, businessType.name, state.name]);

  switch (config.template) {
    case "pharmacy":
      return <PharmacyHome />;
    case "clinic":
      return <ClinicTemplate />;
    case "laboratory":
      return <LaboratoryTemplate />;
    case "diagnostic":
      return <DiagnosticTemplate />;
  }
}
