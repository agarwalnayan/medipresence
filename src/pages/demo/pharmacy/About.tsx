import { Link } from "react-router-dom";
import { Mail, Phone, Clock, MapPin, FileCheck2, UserRoundCheck, CalendarClock } from "lucide-react";
import { useDemoSite } from "../../../context/DemoSiteContext";
import { SampleNotice } from "../../../components/shared/SampleNotice";

export default function PharmacyAbout() {
  const { business, config, basePath } = useDemoSite();
  const has = (id: string) => (config.modules as string[]).includes(id);
  const mapQuery = encodeURIComponent(`${business.addressLine1} ${business.addressLine2}`);

  return (
    <div className="flex flex-col bg-background text-foreground">
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 bg-primary/5" aria-hidden="true"></div>
        <div className="container relative xl:min-h-[560px]">
          <div className="max-w-[680px]">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true"></span>
              About us
            </span>
            <h1 className="mb-6 text-3xl font-bold leading-tight text-foreground lg:text-5xl">
              {business.heroHeading}
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              {business.name} is a fictional neighbourhood pharmacy in {business.city},{" "}
              {business.stateName}. {business.tagline}.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-[520px] xl:absolute xl:right-0 xl:top-14 xl:mt-0 xl:w-[420px] xl:max-w-none">
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-border shadow-lg lg:h-[500px]">
              <img
                src="/assets/pharmacy/hero/about-hero.jpg"
                alt={`${business.name} consultation counter (sample image)`}
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/75 to-transparent p-8">
                <h2 className="font-semibold text-white">Visit our store</h2>
                <p className="mt-1 text-sm text-white/90">
                  {business.addressLine1}, {business.addressLine2}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-grow">
        {/* Pharmacy profile */}
        <section className="border-b border-border bg-background py-16">
          <div className="container">
            <h2 className="mb-10 text-center text-2xl font-bold text-foreground">Our pharmacy</h2>
            <div className="grid items-start gap-12 lg:grid-cols-2">
              <div className="space-y-6">
                {business.about.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "text-lg leading-relaxed text-muted-foreground"
                        : "text-base leading-relaxed text-muted-foreground"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
                <SampleNotice />
              </div>
              <div className="space-y-4">
                {business.trustPoints.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <FileCheck2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-sm text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pharmacist & licence */}
        <section className="bg-secondary py-16">
          <div className="container">
            <h2 className="mb-10 text-center text-2xl font-bold text-foreground">
              Pharmacist &amp; licensing
            </h2>
            <div className="grid items-start gap-12 lg:grid-cols-2">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-primary shadow-sm">
                    <UserRoundCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Appointed pharmacist</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {business.pharmacist
                        ? `${business.pharmacist.name} — ${business.pharmacist.qualification}. Available: ${business.pharmacist.timings}.`
                        : "A qualified pharmacist is available during opening hours to advise on medicines, dosage and general health."}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-primary shadow-sm">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Speak to our pharmacist</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Call or visit during store hours for guidance on your prescriptions and
                      over-the-counter needs. Prescription-only medicines are dispensed in store
                      only.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h3 className="mb-4 font-semibold text-foreground">Licence information</h3>
                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="mb-1 text-xs font-medium text-foreground">Licence number</p>
                  <p className="font-mono text-sm text-foreground">
                    {business.licence?.licenceNumber ?? "Sample information — replace with verified business details."}
                  </p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Licence and pharmacist entries are sample content for this demonstration and are
                  not real regulatory identifiers.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-primary">
                  {has("licence-details") && (
                    <Link to={`${basePath}/licence-details`} className="inline-flex items-center gap-1.5 hover:underline">
                      <FileCheck2 className="h-4 w-4" aria-hidden="true" /> Full licence details
                    </Link>
                  )}
                  {has("pharmacist-details") && (
                    <Link to={`${basePath}/pharmacist-details`} className="inline-flex items-center gap-1.5 hover:underline">
                      <UserRoundCheck className="h-4 w-4" aria-hidden="true" /> Pharmacist details
                    </Link>
                  )}
                  {has("weekly-stock") && (
                    <Link to={`${basePath}/weekly-stock`} className="inline-flex items-center gap-1.5 hover:underline">
                      <CalendarClock className="h-4 w-4" aria-hidden="true" /> Weekly stock
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <section id="contact" className="scroll-mt-20 border-t border-border bg-background py-16">
        <div className="container">
          <h2 className="mb-10 text-center text-2xl font-bold text-foreground">
            Contact &amp; location
          </h2>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <ContactRow icon={MapPin} label="Address">
                {business.addressLine1}
                <br />
                {business.addressLine2}
              </ContactRow>
              <ContactRow icon={Phone} label="Phone">
                <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
                  {business.phone}
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                <a href={`mailto:${business.email}`} className="break-all text-primary hover:underline">
                  {business.email}
                </a>
              </ContactRow>
              <ContactRow icon={Clock} label="Opening hours">
                {business.hours.map((entry) => (
                  <span key={entry.days} className="block">
                    {entry.days}: {entry.time}
                  </span>
                ))}
              </ContactRow>
            </div>

            {/* Static illustrative map panel */}
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-border bg-secondary">
              <img
                src="/assets/pharmacy/hero/map.jpg"
                alt={`Illustrative map image for the ${business.name} demo location in ${business.city}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl border border-border bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{business.city}</p>
                  <p className="text-xs text-muted-foreground">{business.name} · demo location</p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-4 top-4 rounded-lg border border-border bg-white/95 px-3 py-2 text-xs font-medium text-primary shadow-sm hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Search address in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <div>
        <p className="text-xs font-semibold text-foreground">{label}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}
