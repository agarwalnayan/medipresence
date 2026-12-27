import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ProductCard } from "../../../components/pharmacy/ProductCard";
import {
  Search,
  MapPin,
  Clock,
  Phone,
  Mail,
  ShieldCheck,
  FileCheck2,
  UserRoundCheck,
  CalendarClock,
  BadgeCheck,
} from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../../../data/pharmacy";
import { useDemoSite } from "../../../context/DemoSiteContext";

/** Small, consistent card used for the legal & transparency quick links. */
function InfoLinkCard({
  to,
  icon: Icon,
  title,
  description,
}: {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <Link
      to={to}
      className="flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-sm transition-colors hover:border-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block font-semibold text-foreground">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
          {description}
        </span>
      </span>
    </Link>
  );
}

export default function PharmacyHome() {
  const navigate = useNavigate();
  const { business, config, state, basePath } = useDemoSite();
  const [query, setQuery] = useState("");

  const featured = PRODUCTS.filter((p) => p.id !== "p-107" && p.inStock).slice(0, 4);
  const popular = PRODUCTS.slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `${basePath}/catalogue?q=${encodeURIComponent(trimmed)}` : `${basePath}/catalogue`);
  };

  const has = (id: string) => (config.modules as string[]).includes(id);

  const transparencyCards = [
    has("licence-details") && {
      to: `${basePath}/licence-details`,
      icon: FileCheck2,
      title: "Drug licence details",
      description: "Pharmacy name, drug licence number, licence holder and licensed premises address.",
    },
    has("pharmacist-details") && {
      to: `${basePath}/pharmacist-details`,
      icon: UserRoundCheck,
      title: "Appointed pharmacist",
      description: "Name, registration number and photograph of the appointed pharmacist.",
    },
    has("weekly-stock") && {
      to: `${basePath}/weekly-stock`,
      icon: CalendarClock,
      title: "Weekly stock details",
      description: "Week-wise stock statement with the date it was last refreshed.",
    },
    has("stock-visibility") && {
      to: `${basePath}/stock`,
      icon: BadgeCheck,
      title: "Stock availability",
      description: "Product-wise availability at the store, refreshed regularly.",
    },
  ].filter(Boolean) as { to: string; icon: React.ComponentType<{ className?: string }>; title: string; description: string }[];

  return (
    <div className="flex flex-col bg-background text-foreground">
      {/* Search banner */}
      <section className="border-b border-border bg-background">
        <div className="container py-6">
          <div className="mx-auto max-w-xl">
            <form onSubmit={handleSearch} role="search" className="relative">
              <label htmlFor="pharmacy-home-search" className="sr-only">
                Search medicines and health products
              </label>
              <Search
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="pharmacy-home-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search medicines, health products & more…"
                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-24 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 bg-primary/5" aria-hidden="true"></div>
        <div className="container relative xl:min-h-[560px]">
          <div className="max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true"></span>
              {business.heroEyebrow}
            </span>
            <h1 className="mb-6 text-3xl font-bold leading-tight text-foreground lg:text-5xl">
              {business.heroHeading}
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {business.heroSubheading}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to={`${basePath}/catalogue`}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {config.businessType === "pharmacy" ? "Browse medicines" : "Browse products"}
              </Link>
              <Link
                to={`${basePath}/about`}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                About us
              </Link>
            </div>
          </div>

          {/* Hero visual panel */}
          <div className="mx-auto mt-12 max-w-[520px] xl:absolute xl:right-0 xl:top-14 xl:mt-0 xl:w-[420px] xl:max-w-none">
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-border shadow-lg lg:h-[500px]">
              <img
                src={business.heroImage}
                alt={business.heroImageAlt}
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/75 to-transparent p-8">
                <div className="max-w-md">
                  <h2 className="font-semibold text-white">Visit our store</h2>
                  <p className="mt-1 text-sm text-white/90">
                    {business.addressLine1}, {business.addressLine2}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-border bg-background py-16">
        <div className="container">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Shop by category</h2>
            <Link to={`${basePath}/catalogue`} className="text-sm font-medium text-primary hover:underline">
              View all categories
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {CATEGORIES.slice(1).map((category) => (
              <Link
                key={category.id}
                to={`${basePath}/catalogue?category=${category.id}`}
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-white px-5 py-6 transition-all hover:border-primary hover:shadow-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-border bg-secondary transition-colors group-hover:border-primary">
                  <span className="font-medium text-muted-foreground group-hover:text-primary">
                    {category.id.slice(0, 1).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                  {category.name}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {category.productCount} products
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Legal & transparency quick links (state-dependent, from config) */}
      {transparencyCards.length > 0 && (
        <section className="border-b border-border bg-secondary py-16">
          <div className="container">
            <div className="mb-8 max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                {state.name} · Pharmacy information
              </p>
              <h2 className="text-2xl font-bold text-foreground">
                Licence, pharmacist &amp; stock information
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Published openly on this website as part of the {state.name} pharmacy
                configuration. Every entry below is sample content and must be replaced with
                verified business details.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {transparencyCards.map((card) => (
                <InfoLinkCard key={card.to} {...card} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="py-16">
        <div className="container">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Featured products</h2>
            <Link to={`${basePath}/catalogue`} className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} showAddToCart={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust information */}
      <section className="border-b border-t border-border bg-secondary py-16">
        <div className="container">
          <h2 className="mb-10 text-center text-2xl font-bold text-foreground">
            Why choose {business.name}
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {business.trustPoints.map((point, i) => (
              <div key={i} className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-white text-primary shadow-sm">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular products */}
      <section className="py-16">
        <div className="container">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Popular products</h2>
            <Link to={`${basePath}/catalogue`} className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {popular.map((product) => (
              <ProductCard key={product.id} product={product} showAddToCart />
            ))}
          </div>
        </div>
      </section>

      {/* Store info */}
      <section className="border-t border-border py-16">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <h2 className="mb-4 text-xl font-bold text-foreground">Visit our store</h2>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                {business.addressLine1}
                <br />
                {business.addressLine2}
              </p>
              <div className="mb-6 flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm text-muted-foreground">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${business.addressLine1} ${business.addressLine2}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Find us on the map
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-1 text-sm leading-relaxed text-muted-foreground">
                  {business.hours.map((entry) => (
                    <p key={entry.days}>
                      {entry.days}: {entry.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-xl font-bold text-foreground">Contact us</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-sm text-muted-foreground">
                    <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
                      {business.phone}
                    </a>
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-sm text-muted-foreground">
                    <a href={`mailto:${business.email}`} className="break-all text-primary hover:underline">
                      {business.email}
                    </a>
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-xl font-bold text-foreground">Pharmacist on duty</h2>
              {business.pharmacist ? (
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {business.pharmacist.name} — {business.pharmacist.qualification}. Timings:{" "}
                  {business.pharmacist.timings}.
                </p>
              ) : (
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  A qualified, registered pharmacist is available during opening hours to answer
                  your questions about medicines, dosage and general health.
                </p>
              )}
              {has("pharmacist-details") ? (
                <Link
                  to={`${basePath}/pharmacist-details`}
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View pharmacist details
                </Link>
              ) : (
                <Link
                  to={`${basePath}/about`}
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  About the pharmacy
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
