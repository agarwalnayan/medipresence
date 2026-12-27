import { useDemoSite } from "../../context/DemoSiteContext";
import { SiteSection } from "../shared/SiteSection";
import { SampleNotice } from "../shared/SampleNotice";

/**
 * Practitioner table reused by two modules:
 *  - clinic: `id="qualifications-registrations"` (doctors' qualifications & council registrations)
 *  - laboratory / diagnostic: `id="practitioner-details"` (practitioners & credentials)
 */
export function PractitionerTableSection({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
}) {
  const { business } = useDemoSite();
  const practitioners = business.practitioners ?? [];

  return (
    <SiteSection id={id} eyebrow={eyebrow} title={title} intro={intro} tone="white">
      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              {title} — sample names, qualifications and registration numbers
            </caption>
            <thead className="border-b border-border bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Name &amp; role
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Qualification
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Registration number
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Registering council
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {practitioners.map((person) => (
                <tr key={person.name} className="align-top">
                  <th scope="row" className="px-5 py-4 font-medium text-foreground">
                    {person.name}
                    <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                      {person.role}
                    </span>
                  </th>
                  <td className="px-5 py-4 text-muted-foreground">{person.qualification}</td>
                  <td className="px-5 py-4 font-mono text-xs text-foreground">
                    {person.registrationNumber}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{person.council}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: stacked cards */}
        <ul className="divide-y divide-border md:hidden">
          {practitioners.map((person) => (
            <li key={person.name} className="p-5">
              <p className="font-semibold text-foreground">{person.name}</p>
              <p className="text-xs text-muted-foreground">{person.role}</p>
              <dl className="mt-3 space-y-2 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Qualification
                  </dt>
                  <dd className="text-foreground">{person.qualification}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Registration number
                  </dt>
                  <dd className="font-mono text-xs text-foreground">{person.registrationNumber}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Registering council
                  </dt>
                  <dd className="text-muted-foreground">{person.council}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5">
        <SampleNotice>
          All practitioner names, qualifications, registration numbers and councils are fictional
          sample entries. Replace them with the verified details of the practitioners actually
          associated with this business, and confirm each registration is current.
        </SampleNotice>
      </div>
    </SiteSection>
  );
}
