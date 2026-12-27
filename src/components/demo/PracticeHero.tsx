import { Link } from "react-router-dom";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";

/**
 * Shared hero for the clinic, laboratory and diagnostic templates. Content is
 * read from the demo business record so both states reuse the same layout.
 */
export function PracticeHero({ primaryAnchor }: { primaryAnchor?: string }) {
  const { business, businessType, config, state, planPath } = useDemoSite();

  return (
    <section className="border-b border-border bg-background">
      <div className="container py-12 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                {business.heroEyebrow}
              </span>
              <span className="inline-flex items-center rounded-full border border-dashed border-border px-3 py-1 text-[11px] font-medium text-muted-foreground">
                Fictional sample business
              </span>
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {business.heroHeading}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {business.heroSubheading}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {primaryAnchor && (
                <a
                  href={`#${primaryAnchor}`}
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {businessType.heroCtaLabel}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Phone className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
                Call {business.phone}
              </a>
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {business.addressLine1}, {business.addressLine2}
              </span>
            </p>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary shadow-sm lg:aspect-[5/4]">
              <img
                src={business.heroImage}
                alt={business.heroImageAlt}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-border bg-white px-4 py-3 shadow-md sm:right-auto sm:max-w-xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {config.state === "MH"
                  ? "Maharashtra sample configuration"
                  : `${state.name} sample configuration`}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Demo preview with sample content.{" "}
                <Link to={planPath} className="font-medium text-primary hover:underline">
                  See what&apos;s included
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Trust points */}
        <ul className="mt-10 grid gap-x-8 gap-y-3 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {business.trustPoints.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
