import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";
import { SiteSection } from "../shared/SiteSection";
import { SampleNotice } from "../shared/SampleNotice";

/** Contact block shared by the clinic, laboratory and diagnostic templates. */
export function ContactSection() {
  const { business, businessType } = useDemoSite();
  const mapQuery = encodeURIComponent(`${business.addressLine1} ${business.addressLine2}`);

  return (
    <SiteSection
      id="contact"
      eyebrow="Contact"
      title={`Visit or call ${business.name}`}
      intro={`Reach the ${businessType.name.toLowerCase()} during opening hours. All contact details shown are sample entries for this demonstration.`}
      tone="muted"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-foreground">Address</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {business.addressLine1}
                <br />
                {business.addressLine2}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold text-foreground">Phone &amp; email</h3>
              <p className="mt-1.5 text-sm leading-relaxed">
                <a
                  href={`tel:${business.phone.replace(/\s/g, "")}`}
                  className="block text-primary hover:underline"
                >
                  {business.phone}
                </a>
                <a
                  href={`mailto:${business.email}`}
                  className="mt-1 block break-all text-primary hover:underline"
                >
                  {business.email}
                </a>
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Replies within one working day
                (sample)
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-foreground">Opening hours</h3>
              <dl className="mt-2 space-y-1.5 text-sm">
                {business.hours.map((entry) => (
                  <div key={entry.days} className="flex flex-col">
                    <dt className="font-medium text-foreground">{entry.days}</dt>
                    <dd className="text-muted-foreground">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <SampleNotice>
          Phone number, email, address and opening hours are fictional sample content for this
          demonstration {businessType.name.toLowerCase()}. Replace them with verified business
          details before publishing.
        </SampleNotice>
      </div>
    </SiteSection>
  );
}
