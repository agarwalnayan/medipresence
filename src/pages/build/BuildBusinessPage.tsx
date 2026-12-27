import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { WebsiteSetupFlow } from "../../components/setup/WebsiteSetupFlow";
import { BusinessTypeSelector } from "../../components/setup/BusinessTypeSelector";
import { getStateBySlug } from "../../config/states";

/** `/build/:stateSlug` — Step 2: choose one of the four business types. */
export default function BuildBusinessPage() {
  const { stateSlug } = useParams<{ stateSlug: string }>();
  const state = getStateBySlug(stateSlug);

  useEffect(() => {
    document.title = state
      ? `Choose a business type in ${state.name} — MediPresence`
      : "Choose a business type — MediPresence";
  }, [state]);

  if (!state) {
    return <Navigate to="/build" replace />;
  }

  return (
    <WebsiteSetupFlow
      currentStep={2}
      title={`What kind of healthcare business do you run in ${state.name}?`}
      description="Pick the option closest to your business. Each one opens a different website preview, with only the pages that make sense for that business type."
      backLink={{ to: "/build", label: "Change state" }}
    >
      <BusinessTypeSelector state={state} />
    </WebsiteSetupFlow>
  );
}
