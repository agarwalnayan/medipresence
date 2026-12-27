import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, AlertTriangle, Phone } from "lucide-react";
import { useCart, type CartItem } from "../../../components/pharmacy/CartContext";
import { PRODUCTS } from "../../../data/pharmacy";
import { useDemoSite } from "../../../context/DemoSiteContext";

export default function PharmacyCart() {
  const navigate = useNavigate();
  const { business, basePath } = useDemoSite();
  const { items, removeItem, setQuantity, itemCount, clearCart } = useCart();

  const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
  const estimatedTotal = items.reduce((sum, item) => {
    const product = productById(item.productId);
    return sum + (product && product.inStock ? product.price * item.quantity : 0);
  }, 0);

  return (
    <div className="flex flex-col bg-background text-foreground">
      <section className="py-8">
        <div className="container">
          <button
            type="button"
            onClick={() => navigate(basePath)}
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            <ChevronLeft className="h-3 w-3" aria-hidden="true" /> Back to home
          </button>

          {items.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center justify-center py-20 text-center">
              <div className="mb-6 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground">
                <AlertTriangle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Your enquiry list is empty</h1>
              <p className="mb-8 mt-2 text-muted-foreground">
                Add products from the catalogue to prepare a list of items to ask about at the store.
              </p>
              <Link
                to={`${basePath}/catalogue`}
                className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Browse medicines
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-4">
              {/* List items */}
              <div className="space-y-6 lg:col-span-3">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Your enquiry list</h1>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    This list stays in your browser tab only — nothing is sent to the store or
                    saved. Show it at the counter or call the pharmacist to check availability.
                  </p>
                </div>
                {items.map((item: CartItem) => {
                  const product = productById(item.productId);
                  if (!product) return null;
                  return (
                    <div
                      key={product.id}
                      className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-white p-4 shadow-sm sm:flex-nowrap"
                    >
                      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                          }}
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <span className="text-xs font-semibold text-white">Out of stock</span>
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex justify-between gap-2">
                          <h2 className="line-clamp-2 font-semibold text-foreground">
                            <Link to={`${basePath}/product/${product.id}`} className="hover:underline">
                              {product.name}
                            </Link>
                          </h2>
                          {product.prescription && (
                            <span className="ml-2 inline-flex shrink-0 items-center gap-1 rounded border border-primary px-2 py-0.5 text-[10px] font-semibold text-primary">
                              Rx
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-muted-foreground">{product.pack}</p>
                        <div className="mt-2 flex items-baseline gap-2">
                          <span className="font-semibold text-foreground">₹{product.price}</span>
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{product.mrp}
                          </span>
                        </div>
                      </div>
                      <div className="flex w-full items-center gap-2 sm:w-auto">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.productId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-xs font-bold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-xs font-medium text-foreground" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.productId, item.quantity + 1)}
                          disabled={!product.inStock}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-xs font-bold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          className="ml-2 rounded-md px-2 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          aria-label={`Remove ${product.name} from enquiry list`}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="rounded-xl border border-border bg-white p-6 shadow-sm lg:sticky lg:top-24">
                  <h2 className="mb-6 text-lg font-bold text-foreground">List summary</h2>
                  <div className="mb-6 space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Items ({itemCount} pack{itemCount !== 1 ? "s" : ""})
                      </span>
                      <span className="font-medium text-foreground">{items.length} product{items.length !== 1 ? "s" : ""}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sample indicative total</span>
                      <span className="font-medium text-foreground">₹{estimatedTotal}</span>
                    </div>
                  </div>
                  <div className="space-y-3 border-t border-border pt-6">
                    <a
                      href={`tel:${business.phone.replace(/\s/g, "")}`}
                      className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                      Call the store to check stock
                    </a>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Clear list
                    </button>
                  </div>
                  <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground">
                    Frontend demonstration only: no order is placed, no payment is collected and no
                    medicine is reserved or delivered. Prices are fictional sample values.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
