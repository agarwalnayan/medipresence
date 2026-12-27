import { Link, useParams } from "react-router-dom";
import { useCart } from "../../../components/pharmacy/CartContext";
import { Mail, Phone, MapPin, FileText, Info } from "lucide-react";
import { PRODUCTS } from "../../../data/pharmacy";
import { useDemoSite } from "../../../context/DemoSiteContext";
import { SampleNotice } from "../../../components/shared/SampleNotice";

export default function PharmacyProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const { addItem } = useCart();
  const { business, basePath, config } = useDemoSite();

  const product = PRODUCTS.find((p) => p.id === productId);
  const stockEntry = business.stock?.entries.find((entry) => entry.productId === productId);
  const stockNote = stockEntry?.status === "limited" ? stockEntry.note : undefined;
  const hasPrescriptionInfo = config.modules.includes("prescription-info");

  if (!product) {
    return (
      <div className="flex flex-col bg-background text-foreground">
        <section className="py-20">
          <div className="container">
            <Link
              to={`${basePath}/catalogue`}
              className="mb-4 inline-block text-sm font-medium text-primary hover:underline"
            >
              ← Back to medicines
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Product not found</h1>
            <p className="mt-4 text-muted-foreground">
              The product you are looking for isn&apos;t listed in this sample catalogue.
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-background text-foreground">
      <section className="py-8">
        <div className="container">
          <Link
            to={`${basePath}/catalogue`}
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            <span aria-hidden="true">←</span> Back to medicines
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Image */}
            <div className="relative h-64 overflow-hidden rounded-2xl border border-border bg-secondary lg:h-[520px]">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="h-full w-full object-cover"
                loading="eager"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                }}
              />
              {product.prescription && (
                <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded border border-primary bg-white/90 px-2.5 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Prescription required
                </div>
              )}
              {!product.inStock && (
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded border border-destructive bg-white/90 px-2.5 py-1 text-xs font-semibold text-destructive shadow-sm backdrop-blur">
                  Out of stock
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-start gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {product.brand}
                </span>
                {product.prescription && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded border border-primary bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    Prescription-only medicine
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold leading-tight text-foreground">{product.name}</h1>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">₹{product.price}</span>
                <span className="text-sm text-muted-foreground line-through">MRP ₹{product.mrp}</span>
                <span className="rounded bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent-foreground">
                  Sample price · save ₹{product.mrp - product.price}
                </span>
              </div>

              <dl className="grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Pack size
                  </dt>
                  <dd className="text-sm text-foreground">{product.pack}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Availability
                  </dt>
                  <dd>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                        product.inStock
                          ? "border-accent/20 bg-accent/10 text-accent-foreground"
                          : "border-destructive/20 bg-destructive/10 text-destructive"
                      }`}
                    >
                      {product.inStock ? "In stock at the store" : "Out of stock"}
                    </span>
                  </dd>
                </div>
              </dl>

              {stockNote && (
                <p className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{stockNote} (sample stock note — call the store to confirm).</span>
                </p>
              )}

              <div className="border-t border-border pt-6">
                <h2 className="mb-3 text-sm font-medium text-foreground">Product description</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {product.shortDescription}
                </p>
                <div className="mt-4">
                  <SampleNotice>
                    Fictional product and sample details used for demonstration only. Consult a
                    qualified pharmacist or doctor before use. Nothing here is medical advice.
                  </SampleNotice>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => addItem(product.id)}
                  disabled={!product.inStock || product.prescription}
                  className={`inline-flex w-full items-center justify-center rounded-lg px-6 py-3.5 text-sm font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 ${
                    product.inStock && !product.prescription
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "border border-border bg-white text-muted-foreground"
                  }`}
                >
                  {product.prescription
                    ? "Prescription-only — available in store"
                    : !product.inStock
                      ? "Out of stock"
                      : "Add to enquiry list"}
                </button>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {product.prescription
                    ? "Bring your prescription to the store. Prescriptions cannot be uploaded, transmitted or stored through this website."
                    : "The enquiry list is a frontend demonstration only — no order is placed, no payment is taken and no medicine is delivered."}
                </p>
                {hasPrescriptionInfo && (
                  <Link
                    to={`${basePath}/prescription`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    How prescription medicines work at our store
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-10">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-foreground">Call us</p>
                <a
                  href={`tel:${business.phone.replace(/\s/g, "")}`}
                  className="text-sm text-primary hover:underline"
                >
                  {business.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-foreground">Email us</p>
                <a
                  href={`mailto:${business.email}`}
                  className="break-all text-sm text-primary hover:underline"
                >
                  {business.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-foreground">Visit us</p>
                <p className="text-sm text-muted-foreground">
                  {business.addressLine1}, {business.addressLine2}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
