import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "../ui/cn";
import { useDemoSite } from "../../context/DemoSiteContext";
import type { NavItem } from "../../config/types";

function FooterLink({ item }: { item: NavItem }) {
  if (item.to.startsWith("#")) {
    return (
      <a href={item.to} className="transition-colors hover:text-foreground">
        {item.label}
      </a>
    );
  }
  return (
    <Link to={item.to} className="transition-colors hover:text-foreground">
      {item.label}
    </Link>
  );
}

/**
 * Business website footer. Content is data-driven: the "Explore" and
 * "Information" columns list only modules enabled for the current
 * configuration, and the update notice appears only when the
 * `website-updates` module is enabled.
 */
export function BusinessFooter() {
  const { business, navItems, footerInfoItems, config } = useDemoSite();
  const showUpdateNotice = config.modules.includes("website-updates") && business.stock;
  const hasInfoColumn = footerInfoItems.length > 0;

  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-12 md:py-16">
        <div
          className={cn(
            "mb-10 grid gap-10 md:grid-cols-2",
            hasInfoColumn ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-white shadow-sm">
                {business.initials}
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                {business.name}
              </span>
            </div>
            <p className="max-w-[280px] text-sm leading-relaxed text-muted-foreground">
              {business.about[0]}
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Explore
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {navItems.map((item) => (
                <li key={item.moduleId}>
                  <FooterLink item={item} />
                </li>
              ))}
            </ul>
          </div>

          {hasInfoColumn && (
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                Information
              </h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {footerInfoItems.map((item) => (
                  <li key={item.moduleId}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p className="max-w-[230px] leading-relaxed">
                  {business.addressLine1}
                  <br />
                  {business.addressLine2}
                </p>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`tel:${business.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-foreground"
                >
                  {business.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`mailto:${business.email}`}
                  className="break-all transition-colors hover:text-foreground"
                >
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-1">
                  {business.hours.map((entry) => (
                    <p key={entry.days} className="leading-relaxed">
                      {entry.days}: {entry.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {showUpdateNotice && business.stock && (
          <div className="mb-8 flex flex-col gap-1.5 rounded-lg border border-border bg-secondary px-4 py-3 text-xs text-secondary-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p>
              <span className="font-semibold">Website last updated:</span>{" "}
              {business.stock.updatedOn}
            </p>
            <p className="text-muted-foreground">{config.updatePolicy}</p>
          </div>
        )}

        <div className="flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl leading-relaxed">{business.disclaimer}</p>
          <p className="shrink-0">
            Part of the{" "}
            <Link to="/" className="font-medium text-primary hover:underline">
              MediPresence demo platform
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
