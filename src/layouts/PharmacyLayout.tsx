import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { CartProvider } from "../components/pharmacy/CartProvider";
import { useCart } from "../components/pharmacy/CartContext";
import { CartDrawer } from "../components/pharmacy/CartDrawer";
import { BusinessNavbar } from "../components/shared/BusinessNavbar";
import { BusinessFooter } from "../components/shared/BusinessFooter";
import { DemoPreviewBar } from "../components/shared/DemoPreviewBar";
import { RouteFallback } from "../components/shared/RouteFallback";

function CartButton() {
  const { itemCount, toggleCart, isOpen } = useCart();

  return (
    <button
      type="button"
      onClick={toggleCart}
      aria-label={`Enquiry list (${itemCount} items)`}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ShoppingCart className="h-5 w-5" aria-hidden="true" />
      {itemCount > 0 && (
        <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
          {itemCount}
        </span>
      )}
    </button>
  );
}

function PharmacyHeader() {
  return <BusinessNavbar trailing={<CartButton />} mobileTrailing={<CartButton />} />;
}

/**
 * Demo website layout for the Pharmacy template (both states). The cart is a
 * simulated enquiry basket: no ordering, payment or prescription handling.
 */
export default function PharmacyLayout() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <DemoPreviewBar />
        <PharmacyHeader />
        <main className="flex-grow">
          <Suspense fallback={<RouteFallback />}>
            <Outlet />
          </Suspense>
        </main>
        <BusinessFooter />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
