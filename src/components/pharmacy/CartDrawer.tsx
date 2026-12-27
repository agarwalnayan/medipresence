import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ListChecks } from "lucide-react";
import { useCart } from "./CartContext";
import { PRODUCTS } from "../../data/pharmacy";
import { useDemoSite } from "../../context/DemoSiteContext";

export function CartDrawer() {
  const { basePath } = useDemoSite();
  const { items, removeItem, setQuantity, itemCount, isOpen, closeCart, clearCart } = useCart();

  const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen || !items.length) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div className="relative flex w-full flex-col border-l border-border bg-white shadow-2xl md:w-[420px]">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 id="cart-drawer-title" className="font-semibold text-foreground">
            Your enquiry list
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close enquiry list"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
          {items.map((item) => {
            const product = productById(item.productId);
            if (!product) return null;
            return (
              <div key={product.id} className="flex items-center gap-3">
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                    }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-0.5 flex items-baseline justify-between gap-2">
                    <h3 className="truncate text-sm font-semibold text-foreground">{product.name}</h3>
                    {product.prescription && (
                      <span className="ml-2 inline-flex shrink-0 items-center rounded border border-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                        Rx
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{product.pack}</p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">₹{product.price}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setQuantity(item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-xs font-bold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-xs font-medium text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.productId, item.quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-xs font-bold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="ml-1 rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Remove ${product.name} from enquiry list`}
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-border bg-background px-6 py-4">
          <div className="mb-3 flex justify-between text-sm">
            <span className="text-muted-foreground">Products in list</span>
            <span className="font-semibold text-foreground">
              {items.length} product{items.length !== 1 ? "s" : ""} · {itemCount} pack{itemCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="space-y-2">
            <Link
              to={`${basePath}/cart`}
              onClick={closeCart}
              className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ListChecks className="mr-2 h-4 w-4" aria-hidden="true" />
              View enquiry list
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="w-full rounded-lg border border-border bg-transparent px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear list
            </button>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
            Frontend demonstration only. No order is placed, no payment is processed and no
            medicine is delivered.
          </p>
        </div>
      </div>
    </div>
  );
}
