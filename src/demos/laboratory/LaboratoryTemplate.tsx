import { useMemo, useState } from "react";
import { Clock, FlaskConical, IndianRupee, Package, Search, ShieldCheck } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";
import { PracticeHero } from "../../components/demo/PracticeHero";
import { AboutSection } from "../../components/demo/AboutSection";
import { ContactSection } from "../../components/demo/ContactSection";
import { PractitionerTableSection } from "../../components/demo/PractitionerTableSection";
import { RateTableSection } from "../../components/demo/RateTableSection";
import { RegistrationSection, PatientRightsSection } from "../../components/demo/ClinicalTransparencySections";
import { SiteSection } from "../../components/shared/SiteSection";
import { SampleNotice } from "../../components/shared/SampleNotice";
import { LAB_PACKAGES, LAB_TESTS, formatRate } from "../../data/demoBusinesses/catalogues";

const TEST_CATEGORIES = ["All", "Haematology", "Biochemistry", "Hormones", "Vitamins", "Clinical Pathology", "Microbiology"] as const;

/**
 * Pathology laboratory template. Sections are gated on the modules enabled in
 * the current configuration (UP or MH).
 */
export default function LaboratoryTemplate() {
  const { business, config } = useDemoSite();
  const has = (id: string) => (config.modules as string[]).includes(id);

  const primaryAnchor = has("test-catalogue") ? "test-catalogue" : has("packages") ? "packages" : undefined;

  return (
    <>
      <PracticeHero primaryAnchor={primaryAnchor} />

      {has("about") && <AboutSection />}

      {has("test-catalogue") && <TestCatalogueSection showRates={has("investigation-rates")} />}

      {has("packages") && (
        <SiteSection
          id="packages"
          eyebrow="Health packages"
          title="Check-up packages"
          intro="Bundled tests often advised together, with the tests included and the sample package rate shown up front."
          tone={has("test-catalogue") ? "muted" : "white"}
        >
          <ul className="grid gap-6 md:grid-cols-2">
            {LAB_PACKAGES.map((pack) => (
              <li key={pack.id} className="flex h-full flex-col rounded-xl border border-border bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{pack.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{pack.description}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Package className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Includes
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {pack.includes.map((test) => (
                      <li
                        key={test}
                        className="rounded-full border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                      >
                        {test}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-4">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Sample package rate
                    </p>
                    <p className="mt-0.5 text-2xl font-bold text-foreground">
                      {formatRate(pack.rate)}{" "}
                      <span className="text-sm font-normal text-muted-foreground line-through">
                        {formatRate(pack.strikeRate)}
                      </span>
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Enquire at the lab
                  </a>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Preparation: {pack.preparation}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <SampleNotice>
              Packages, included tests and rates are fictional sample content. Confirm what is
              included and any conditions (such as fasting) with the laboratory before booking.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("sample-collection") && business.sampleCollection && (
        <SiteSection
          id="sample-collection"
          eyebrow="Sample collection"
          title="How sample collection works"
          intro={business.sampleCollection.intro}
          tone="white"
        >
          <ul className="grid gap-5 md:grid-cols-2">
            {business.sampleCollection.items.map((item, index) => (
              <li key={item.title} className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <SampleNotice>
              Collection timings and procedures are sample content for a fictional laboratory.
              Replace them with verified details before publishing.
            </SampleNotice>
          </div>
        </SiteSection>
      )}

      {has("test-preparation") && (
        <SiteSection
          id="test-preparation"
          eyebrow="Preparation"
          title="How to prepare for your test"
          intro="Fasting, timing and other instructions for the tests in this catalogue. Follow your doctor's advice first."
          tone="muted"
        >
          <ul className="grid gap-4 md:grid-cols-2">
            {LAB_TESTS.map((test) => (
              <li key={test.id} className="rounded-lg border border-border bg-white p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-foreground">{test.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{test.preparation}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-lg border border-dashed border-border bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Note:</span> preparation instructions
            are general sample guidance. If you take medicines, are pregnant or have a long-term
            condition, confirm preparation with your doctor or the laboratory staff.
          </p>
        </SiteSection>
      )}

      {has("investigation-rates") && (
        <RateTableSection
          id="investigation-rates"
          eyebrow="Rates"
          title="Investigation rates"
          intro="Test-wise and package-wise sample rates for the investigations offered at this laboratory."
          rows={[
            ...LAB_TESTS.map((test) => ({
              name: test.name,
              detail: `${test.category} · ${test.sampleType} · Report: ${test.reportTime}`,
              rate: formatRate(test.rate),
              note: "Sample rate",
            })),
            ...LAB_PACKAGES.map((pack) => ({
              name: `${pack.name} (package)`,
              detail: `Includes: ${pack.includes.join(", ")}`,
              rate: formatRate(pack.rate),
              note: `Sample package rate · individual tests ${formatRate(pack.strikeRate)}`,
            })),
          ]}
        />
      )}

      {has("practitioner-details") && (
        <PractitionerTableSection
          id="practitioner-details"
          eyebrow="Our team"
          title="Pathologist & practitioner credentials"
          intro="The pathologists and senior staff associated with the laboratory, with their qualifications and council registration numbers."
        />
      )}

      {has("registration-details") && <RegistrationSection />}

      {has("patient-rights-billing") && <PatientRightsSection />}

      {has("contact") && <ContactSection />}
    </>
  );
}

function TestCatalogueSection({ showRates }: { showRates: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof TEST_CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAB_TESTS.filter((test) => {
      const matchesCategory = category === "All" || test.category === category;
      const matchesQuery =
        !q ||
        test.name.toLowerCase().includes(q) ||
        test.description.toLowerCase().includes(q) ||
        test.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <SiteSection
      id="test-catalogue"
      eyebrow="Tests"
      title="Test catalogue"
      intro="Search the tests offered at this laboratory. Each entry explains what the test checks, the sample needed, report timing and how to prepare."
      tone="muted"
    >
      {/* Controls */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="test-search" className="sr-only">
            Search tests
          </label>
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="test-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by test name or what it checks…"
            className="w-full rounded-lg border border-border bg-white py-2.5 pl-9 pr-4 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
          {LAB_TESTS.length} tests
        </p>
      </div>

      <div
        role="group"
        aria-label="Filter tests by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {TEST_CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={active}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                active
                  ? "bg-primary text-white"
                  : "border border-border bg-white text-foreground hover:bg-secondary"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-white px-6 py-12 text-center">
          <p className="text-base font-medium text-foreground">No tests match your search.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different test name or category, or call the laboratory for help.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 rounded-lg border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Clear search &amp; filters
          </button>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2">
          {filtered.map((test) => (
            <li
              key={test.id}
              className="flex h-full flex-col rounded-xl border border-border bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <FlaskConical className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold leading-snug text-foreground">{test.name}</h3>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-primary">
                      {test.category}
                    </p>
                  </div>
                </div>
                {showRates && (
                  <p className="shrink-0 text-right">
                    <span className="block text-lg font-bold leading-none text-foreground">
                      {formatRate(test.rate)}
                    </span>
                    <span className="mt-1 block text-[10px] text-muted-foreground">sample rate</span>
                  </p>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{test.description}</p>

              <dl className="mt-4 grid gap-3 border-t border-border pt-4 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-muted-foreground">Sample</dt>
                  <dd className="mt-0.5 text-foreground">{test.sampleType}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-muted-foreground">
                    Report time
                  </dt>
                  <dd className="mt-0.5 inline-flex items-center gap-1 text-foreground">
                    <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {test.reportTime}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 rounded-lg bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-secondary-foreground">
                <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Preparation
                </span>
                <p className="mt-1">{test.preparation}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-col gap-3 rounded-lg border border-dashed border-border bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>
          <span className="font-semibold text-foreground">Sample information</span> — test
          descriptions, report times, rates and preparation notes are fictional demonstration
          content and not medical advice.
        </span>
        {showRates && (
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground">
            <IndianRupee className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Full rate list below
          </span>
        )}
      </div>
    </SiteSection>
  );
}
