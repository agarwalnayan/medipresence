import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ScrollManager } from "./components/shared/ScrollManager";
import { RouteFallback } from "./components/shared/RouteFallback";
import DemoSiteRoute, { DemoLayoutRoute } from "./pages/demo/DemoSiteRoute";
import DemoHomePage from "./pages/demo/DemoHomePage";
import {
  PharmacyModule,
  PharmacyOnly,
  RedirectToDemoHome,
} from "./pages/demo/DemoGuards";
// ---------------------------------------------------------------------------
// Route-level code splitting.
// Each page is its own chunk. Demo layouts and business templates are also
// lazy-loaded (see DemoLayoutSwitch and DemoHomePage), so a demo URL downloads
// only the selected configuration's layout, template and modules.
// ---------------------------------------------------------------------------
const MediPresenceLayout = lazy(() => import("./layouts/MediPresenceLayout"));
const Home = lazy(() => import("./pages/Home"));
const Solutions = lazy(() => import("./pages/Solutions"));
const Contact = lazy(() => import("./pages/Contact"));
const BuildStatePage = lazy(() => import("./pages/build/BuildStatePage"));
const BuildBusinessPage = lazy(() => import("./pages/build/BuildBusinessPage"));
const WebsitePlanPage = lazy(() => import("./pages/build/WebsitePlanPage"));
const PharmacyCatalogue = lazy(() => import("./pages/demo/pharmacy/Catalogue"));
const PharmacyProductDetail = lazy(() => import("./pages/demo/pharmacy/ProductDetail"));
const PharmacyPrescription = lazy(() => import("./pages/demo/pharmacy/Prescription"));
const PharmacyAbout = lazy(() => import("./pages/demo/pharmacy/About"));
const PharmacyCart = lazy(() => import("./pages/demo/pharmacy/Cart"));
const PharmacyStock = lazy(() => import("./pages/demo/pharmacy/Stock"));
const PharmacyWeeklyStock = lazy(() => import("./pages/demo/pharmacy/WeeklyStock"));
const PharmacyLicenceDetails = lazy(() => import("./pages/demo/pharmacy/LicenceDetails"));
const PharmacyPharmacistDetails = lazy(() => import("./pages/demo/pharmacy/PharmacistDetails"));

/** Lazy-loaded onboarding pages. */
const SetupLandingPage = lazy(() => import("./features/onboarding/pages/SetupLandingPage"));
const SetupBusinessPage = lazy(() => import("./features/onboarding/pages/SetupBusinessPage"));
const SetupDetailsPage = lazy(() => import("./features/onboarding/pages/SetupDetailsPage"));

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollManager />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* ---------------------------------------------------- MediPresence */}
          <Route element={<MediPresenceLayout />}>
            <Route index element={<Home />} />
            <Route path="solutions" element={<Solutions />} />
            <Route path="contact" element={<Contact />} />
            {/* Setup journey: state → business type → website preview */}
            <Route path="build" element={<BuildStatePage />} />
            <Route path="build/:stateSlug" element={<BuildBusinessPage />} />
            <Route path="plan/:stateSlug/:businessType" element={<WebsitePlanPage />} />
            {/* Onboarding journey: state → business type → setup steps → preview */}
            <Route path="setup/:stateSlug/:businessType" element={<SetupLandingPage />} />
            <Route path="setup/:stateSlug/:businessType/business" element={<SetupBusinessPage />} />
            <Route path="setup/:stateSlug/:businessType/details" element={<SetupDetailsPage />} />
            <Route path="setup/:stateSlug/:businessType/preview" element={<DemoSiteRoute />}>
              <Route element={<DemoLayoutRoute />}>
                <Route index element={<DemoHomePage />} />
                <Route path="catalogue" element={<PharmacyModule module="catalogue"><PharmacyCatalogue /></PharmacyModule>} />
                <Route path="product/:productId" element={<PharmacyModule module="product-info"><PharmacyProductDetail /></PharmacyModule>} />
                <Route path="prescription" element={<PharmacyModule module="prescription-info"><PharmacyPrescription /></PharmacyModule>} />
                <Route path="about" element={<PharmacyModule module="about"><PharmacyAbout /></PharmacyModule>} />
                <Route path="stock" element={<PharmacyModule module="stock-visibility"><PharmacyStock /></PharmacyModule>} />
                <Route path="weekly-stock" element={<PharmacyModule module="weekly-stock"><PharmacyWeeklyStock /></PharmacyModule>} />
                <Route path="licence-details" element={<PharmacyModule module="licence-details"><PharmacyLicenceDetails /></PharmacyModule>} />
                <Route path="pharmacist-details" element={<PharmacyModule module="pharmacist-details"><PharmacyPharmacistDetails /></PharmacyModule>} />
                <Route path="cart" element={<PharmacyOnly><PharmacyCart /></PharmacyOnly>} />
                <Route path="*" element={<RedirectToDemoHome />} />
              </Route>
            </Route>
            {/* Onboarding dashboard — frontend demonstration only */}
            <Route path="dashboard" element={<>No active project</>} />
          </Route>

          {/* ------------------------------------------- Legacy demo URLs */}
          <Route
            path="demo/pharmacy/*"
            element={<Navigate to="/build?business=pharmacy" replace />}
          />
          <Route path="demo/clinic/*" element={<Navigate to="/build?business=clinic" replace />} />
          <Route
            path="demo/laboratory/*"
            element={<Navigate to="/build?business=laboratory" replace />}
          />
          <Route
            path="demo/diagnostic/*"
            element={<Navigate to="/build?business=diagnostic" replace />}
          />
          <Route path="demo" element={<Navigate to="/build" replace />} />

          {/* ---------------------------------- State × business-type demos */}
          <Route path="demo/:stateSlug/:businessType" element={<DemoSiteRoute />}>
            <Route element={<DemoLayoutRoute />}>
              <Route index element={<DemoHomePage />} />

              <Route
                path="catalogue"
                element={
                  <PharmacyModule module="catalogue">
                    <PharmacyCatalogue />
                  </PharmacyModule>
                }
              />
              <Route
                path="product/:productId"
                element={
                  <PharmacyModule module="product-info">
                    <PharmacyProductDetail />
                  </PharmacyModule>
                }
              />
              <Route
                path="prescription"
                element={
                  <PharmacyModule module="prescription-info">
                    <PharmacyPrescription />
                  </PharmacyModule>
                }
              />
              <Route
                path="about"
                element={
                  <PharmacyModule module="about">
                    <PharmacyAbout />
                  </PharmacyModule>
                }
              />
              <Route
                path="stock"
                element={
                  <PharmacyModule module="stock-visibility">
                    <PharmacyStock />
                  </PharmacyModule>
                }
              />
              <Route
                path="weekly-stock"
                element={
                  <PharmacyModule module="weekly-stock">
                    <PharmacyWeeklyStock />
                  </PharmacyModule>
                }
              />
              <Route
                path="licence-details"
                element={
                  <PharmacyModule module="licence-details">
                    <PharmacyLicenceDetails />
                  </PharmacyModule>
                }
              />
              <Route
                path="pharmacist-details"
                element={
                  <PharmacyModule module="pharmacist-details">
                    <PharmacyPharmacistDetails />
                  </PharmacyModule>
                }
              />
              <Route
                path="cart"
                element={
                  <PharmacyOnly>
                    <PharmacyCart />
                  </PharmacyOnly>
                }
              />

              <Route path="*" element={<RedirectToDemoHome />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
