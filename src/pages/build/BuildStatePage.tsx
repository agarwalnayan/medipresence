import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { WebsiteSetupFlow } from "../../components/setup/WebsiteSetupFlow";
import { StateSelector } from "../../components/setup/StateSelector";
import { BUSINESS_TYPE_BY_ID, isBusinessTypeId } from "../../config/businessTypes";

/** `/build` — Step 1: choose Uttar Pradesh or Maharashtra. */
export default function BuildStatePage() {
  const [searchParams] = useSearchParams();
  const businessParam = searchParams.get("business");
  const preselectedBusiness = isBusinessTypeId(businessParam)
    ? BUSINESS_TYPE_BY_ID[businessParam]
    : undefined;

  useEffect(() => {
    document.title = preselectedBusiness
      ? `Choose your state for a ${preselectedBusiness.name} website — MediPresence`
      : "Build your healthcare website — MediPresence";
  }, [preselectedBusiness]);

  return (
    <WebsiteSetupFlow
      currentStep={1}
      title={preselectedBusiness ? `Where is your ${preselectedBusiness.name.toLowerCase()} located?` : "Build your healthcare website"}
      description={
        preselectedBusiness
          ? `Choose your state to open a ${preselectedBusiness.name.toLowerCase()} website preview with the pages and disclosures that apply there.`
          : "Choose your state and business type to open a website preview built for your kind of healthcare business — with the right pages, disclosures and a clearly labelled sample business."
      }
    >
      <StateSelector preselectedBusiness={preselectedBusiness} />
    </WebsiteSetupFlow>
  );
}
