import { useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ProductCard } from "../../../components/pharmacy/ProductCard";
import { PRODUCTS, CATEGORIES } from "../../../data/pharmacy";
import { Search, Filter, MapPin, Clock } from "lucide-react";
import { useDemoSite } from "../../../context/DemoSiteContext";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export default function PharmacyCatalogue() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { business } = useDemoSite();

  const urlQuery = searchParams.get("q") ?? "";
  const urlCategory = searchParams.get("category") ?? "all";
  const urlKey = `${urlQuery}\u0000${urlCategory}`;

  const [query, setQuery] = useState(urlQuery);
  const [categoryId, setCategoryId] = useState(urlCategory);
  const [sort, setSort] = useState<SortValue>("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [syncedUrlKey, setSyncedUrlKey] = useState(urlKey);

  // Keep the inputs in sync when the URL changes (navbar links, back/forward).
  // Adjusting state during render is React's recommended alternative to an
  // effect for deriving state from props/URL, and avoids a stale extra render.
  if (syncedUrlKey !== urlKey) {
    setSyncedUrlKey(urlKey);
    setQuery(urlQuery);
    setCategoryId(urlCategory);
  }

  const filtered = useMemo(() => {
    let result = PRODUCTS.filter((p) => p.inStock);
    if (categoryId !== "all") {
      result = result.filter((p) => p.category === categoryId);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q),
      );
    }
    return [...result].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [query, categoryId, sort]);

  const writeParams = (nextQuery: string, nextCategory: string) => {
    const params = new URLSearchParams(location.search);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    else params.delete("q");
    if (nextCategory !== "all") params.set("category", nextCategory);
    else params.delete("category");
    const search = params.toString();
    navigate(search ? `${location.pathname}?${search}` : location.pathname, { replace: true });
  };

  const submitSearch = (value: string) => {
    setQuery(value);
    writeParams(value, categoryId);
  };

  const updateCategory = (id: string) => {
    setCategoryId(id);
    setQuery("");
    writeParams("", id);
  };

  const selectedCategory = CATEGORIES.find((category) => category.id === categoryId);

  return (
    <div className="flex flex-col bg-background text-foreground">
      {/* Catalogue header */}
      <section className="border-b border-border bg-background">
        <div className="container py-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Medicines &amp; health products</h1>
              <p className="text-sm text-muted-foreground">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""} available at{" "}
                <span className="font-semibold text-foreground">{business.name}</span>
                {selectedCategory ? ` · ${selectedCategory.name}` : ""}
              </p>
            </div>
            <form
              role="search"
              className="flex w-full flex-1 md:w-auto md:flex-none"
              onSubmit={(e) => {
                e.preventDefault();
                submitSearch(query);
              }}
            >
              <div className="relative flex-1">
                <label htmlFor="catalogue-search" className="sr-only">
                  Search medicines
                </label>
                <Search
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="catalogue-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search medicines…"
                  className="w-full rounded-lg border border-border bg-white py-3 pl-9 pr-4 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <button
                type="submit"
                className="ml-3 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      <main className="flex-grow">
        <div className="container py-8">
          {/* Filters bar */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-expanded={showFilters}
              aria-controls="category-filters"
            >
              <Filter className="h-4 w-4" aria-hidden="true" />
              <span>Categories</span>
              <span className="ml-auto text-[10px] font-medium text-muted-foreground" aria-hidden="true">
                {showFilters ? "▲" : "▼"}
              </span>
            </button>
            <div className="ml-auto flex items-center gap-2">
              <label htmlFor="catalogue-sort" className="text-xs text-muted-foreground">
                Sort by:
              </label>
              <select
                id="catalogue-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortValue)}
                className="rounded-lg border border-border bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category pills */}
          {showFilters && (
            <div id="category-filters" className="mb-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => updateCategory("all")}
                aria-pressed={categoryId === "all"}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  categoryId === "all"
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-foreground hover:bg-secondary"
                }`}
              >
                All categories
              </button>
              {CATEGORIES.slice(1).map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => updateCategory(category.id)}
                  aria-pressed={categoryId === category.id}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    categoryId === category.id
                      ? "bg-primary text-white"
                      : "border border-border bg-white text-foreground hover:bg-secondary"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          )}

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="mb-4 text-lg text-muted-foreground">
                No products found matching your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategoryId("all");
                  writeParams("", "all");
                }}
                className="rounded-lg border border-border bg-white px-6 py-2.5 text-sm font-medium text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} showAddToCart />
              ))}
            </div>
          )}

          <p className="mt-10 rounded-lg border border-dashed border-border bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            All products, brands and prices shown are fictional sample content. This catalogue is
            for information only — no medicines can be ordered or paid for online, and
            prescription-only medicines are dispensed in store only.
          </p>
        </div>
      </main>

      {/* Store info strip */}
      <section className="border-t border-border bg-secondary py-8">
        <div className="container">
          <div className="grid gap-6 text-sm md:grid-cols-3 md:gap-8">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-muted-foreground">
                {business.addressLine1}, {business.addressLine2}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-muted-foreground">
                {business.hours.map((entry) => `${entry.days}: ${entry.time}`).join(" · ")}
              </span>
            </div>
            <div className="md:text-right">
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                {business.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
