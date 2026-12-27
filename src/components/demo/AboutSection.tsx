import { CheckCircle2 } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";
import { SiteSection } from "../shared/SiteSection";

/** "About" section shared by the clinic, laboratory and diagnostic templates. */
export function AboutSection() {
  const { business } = useDemoSite();

  return (
    <SiteSection id="about" eyebrow="About" title={`About ${business.name}`} tone="white">
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="space-y-4 lg:col-span-3">
          {business.about.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? "text-base leading-relaxed text-foreground md:text-lg"
                  : "text-sm leading-relaxed text-muted-foreground md:text-base"
              }
            >
              {paragraph}
            </p>
          ))}
          <p className="rounded-lg border border-dashed border-border bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Sample information</span> — replace
            with verified business details. {business.established}.
          </p>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              What you can expect
            </h3>
            <ul className="mt-4 space-y-3">
              {business.trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 text-sm">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Location
                </dt>
                <dd className="mt-1 text-foreground">
                  {business.city}, {business.stateName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${business.phone.replace(/\s/g, "")}`}
                    className="text-primary hover:underline"
                  >
                    {business.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </SiteSection>
  );
}
