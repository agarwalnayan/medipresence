import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { BusinessNavbar } from "../components/shared/BusinessNavbar";
import { BusinessFooter } from "../components/shared/BusinessFooter";
import { DemoPreviewBar } from "../components/shared/DemoPreviewBar";
import { RouteFallback } from "../components/shared/RouteFallback";

/**
 * Shared shell for the Clinic, Laboratory and Diagnostic layouts. Each business
 * type keeps its own layout module (selected by configuration) so it can add
 * template-specific chrome later without duplicating this shell.
 */
export function PracticeLayoutShell() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <DemoPreviewBar />
      <BusinessNavbar />
      <main className="flex-grow">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <BusinessFooter />
    </div>
  );
}
