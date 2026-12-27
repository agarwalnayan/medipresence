import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { RouteFallback } from "../components/shared/RouteFallback";

/**
 * Layout for the MediPresence marketing site: homepage, solutions, contact,
 * state/business selection flow and website plan pages.
 */
export default function MediPresenceLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
