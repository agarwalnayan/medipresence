import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { Plus, FileText } from "lucide-react";
import type { PRODUCTS } from "../../data/pharmacy";
import { useDemoSite } from "../../context/DemoSiteContext";

interface ProductCardProps {
  product: (typeof PRODUCTS)[number];
  showAddToCart?: boolean;
  size?: "default" | "compact";
}

export function ProductCard({
  product,
  showAddToCart = true,
  size = "default",
}: ProductCardProps) {
  const { basePath } = useDemoSite();
  const { addItem } = useCart();
  const isCompact = size === "compact";
  const detailPath = `${basePath}/product/${product.id}`;

  // Add item to cart; stop propagation so the detail navigation does not fire
  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product.id);
  };

  return (
    <div className="group relative flex flex-col rounded-lg border border-border bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Product image with stock & prescription badges */}
      <div className="relative h-48 w-full flex-shrink-0 overflow-hidden rounded-t-lg border-b border-border bg-secondary">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
          }}
        />
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45">
            <span className="text-sm font-semibold text-white">Out of stock</span>
          </div>
        )}
        {product.prescription && (
          <div className="absolute left-2 top-2 inline-flex items-center gap-1 rounded border border-primary bg-white/90 px-2 py-1 text-[10px] font-semibold text-primary shadow-sm backdrop-blur">
            <FileText className="h-3 w-3" aria-hidden="true" />
            Rx
          </div>
        )}
      </div>

      {/* Product details (name, price, pack, brand) */}
      <div className="flex flex-1 flex-col px-4 py-3">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 font-semibold leading-snug text-foreground">
            {/* Stretched link keeps the whole card keyboard-accessible without nested controls */}
            <Link
              to={detailPath}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              {product.name}
            </Link>
          </h3>
          <span className="ml-2 shrink-0 font-bold text-primary">₹{product.price}</span>
        </div>
        <p className="mb-2 line-clamp-1 text-xs text-muted-foreground">{product.pack}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs font-medium text-muted-foreground">{product.brand}</span>
          {showAddToCart && product.inStock && !isCompact ? (
            <button
              type="button"
              onClick={handleAdd}
              className="relative z-10 flex h-8 w-8 items-center justify-center rounded border border-border bg-white text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Add ${product.name} to enquiry list`}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
