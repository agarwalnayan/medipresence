import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Clock } from "lucide-react";
import { cn } from "../ui/cn";
import { useDemoSite } from "../../context/DemoSiteContext";
import type { NavItem } from "../../config/types";

interface BusinessNavbarProps {
  /** Slot for actions such as the pharmacy cart button. */
  trailing?: ReactNode;
  /** Compact action shown next to the menu button on small screens. */
  mobileTrailing?: ReactNode;
}

/**
 * The business website's own header. Navigation items come from the enabled
 * modules of the current configuration, so there is exactly one navbar per
 * demo site and it never shows a module that is switched off.
 */
export function BusinessNavbar({ trailing, mobileTrailing }: BusinessNavbarProps) {
  const { business, navItems, basePath } = useDemoSite();
  const location = useLocation();
  const locationKey = `${location.pathname}${location.search}${location.hash}`;
  const [menu, setMenu] = useState({ locationKey, isOpen: false });

  // Close the mobile menu whenever the route, hash or query changes — whether
  // from a link click or browser back/forward. Adjusting state during render is
  // React's recommended alternative to a synchronous setState in an effect.
  if (menu.locationKey !== locationKey) {
    setMenu({ locationKey, isOpen: false });
  }
  const isOpen = menu.locationKey === locationKey && menu.isOpen;
  const closeMenu = () =>
    setMenu((prev) => (prev.isOpen ? { ...prev, isOpen: false } : prev));

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu((prev) => (prev.isOpen ? { ...prev, isOpen: false } : prev));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const isActive = (item: NavItem) => {
    if (item.to.startsWith("#")) {
      if (item.to === "#about" && location.pathname === basePath) {
        return location.hash === "#about" || location.hash === "#contact";
      }
      return location.hash === item.to;
    }
    if (item.to === basePath) {
      return location.pathname === basePath || location.pathname === `${basePath}/`;
    }
    return (
      location.pathname === item.to ||
      location.pathname.startsWith(`${item.to}/`) ||
      (item.moduleId === "catalogue" && location.pathname.startsWith(`${basePath}/product/`))
    );
  };

  const linkClass = (active: boolean) =>
    cn(
      "transition-colors",
      active ? "font-semibold text-primary" : "text-muted-foreground hover:text-foreground",
    );

  const desktopNav = (
    <nav aria-label="Business website" className="flex items-center gap-6 text-sm font-medium">
      {navItems.map((item) =>
        item.to.startsWith("#") ? (
          <a
            key={item.moduleId}
            href={item.to}
            aria-current={isActive(item) ? "location" : undefined}
            className={linkClass(isActive(item))}
          >
            {item.label}
          </a>
        ) : (
          <Link
            key={item.moduleId}
            to={item.to}
            aria-current={isActive(item) ? "page" : undefined}
            className={linkClass(isActive(item))}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-blur]:bg-background/85">
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to={basePath}
            className="flex min-w-0 items-center gap-2"
            aria-label={`${business.name} homepage`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary font-bold text-white shadow-sm">
              {business.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-lg font-bold tracking-tight text-foreground">
                {business.name}
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-wider text-primary sm:block">
                {business.tagline}
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-6 lg:flex">
            {desktopNav}
            <div className="flex items-center gap-4">
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="hidden items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground xl:flex"
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                <span>{business.phone}</span>
              </a>
              {trailing}
            </div>
          </div>

          {/* Small-screen controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {mobileTrailing}
            <button
              type="button"
              onClick={() => setMenu({ locationKey, isOpen: !isOpen })}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="business-mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          id="business-mobile-menu"
          className="border-t border-border bg-background lg:hidden"
        >
          <nav aria-label="Business website mobile" className="container py-4">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.moduleId}>
                  {item.to.startsWith("#") ? (
                    <a
                      href={item.to}
                      onClick={closeMenu}
                      className={cn(
                        "block rounded-lg px-4 py-3 text-base font-medium transition-colors",
                        isActive(item)
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={closeMenu}
                      className={cn(
                        "block rounded-lg px-4 py-3 text-base font-medium transition-colors",
                        isActive(item)
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2 rounded-lg bg-secondary px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:gap-4">
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1.5 font-medium text-foreground"
              >
                <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {business.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {business.hours[0]?.days}: {business.hours[0]?.time}
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
