import { Link } from "react-router-dom";
import { Eye, MessageCircle } from "lucide-react";
import { useDemoSite } from "../../context/DemoSiteContext";

/**
 * MediPresence chrome shown above every business website preview. It is the
 * single "return to selection" control for the demo: pick another business
 * type in the same state, pick another state, or open the website plan.
 *
 * A contextual CTA is added here: "Want a Website Like This for Your Business?"
 * clicking it navigates to the enquiry form with state and business type
 * already selected, so the visitor can immediately request a custom website.
 */
export function DemoPreviewBar() {
  const {
    state,
    businessType,
    changeBusinessPath,
    changeStatePath,
    planPath,
  } = useDemoSite();

  // Build query params for the contact page
  const contactQuery = `${state?.slug ?? ""}/${businessType?.id ?? ""}`.split("/").filter(Boolean).length > 0
    ? `?state=${state?.slug ?? ""}&businessType=${businessType?.id ?? ""}`
    : "";

  const contactPath = contactQuery ? `/contact${contactQuery}` : "/contact";

  return (
    <div className="border-b border-border bg-secondary text-xs text-secondary-foreground">
      <div className="container flex flex-wrap items-center gap-x-4 gap-y-1.5 py-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
          <Eye className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          MediPresence demo preview
        </span>
        <span className="text-muted-foreground" aria-label="Current selection">
          {state?.name ?? "your state"} <span aria-hidden="true">·</span> {businessType?.name ?? "your business type"}
        </span>
        <nav
          aria-label="Change demo selection"
          className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1"
        >
          <Link
            to={changeBusinessPath}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Change business type
          </Link>
          <Link
            to={changeStatePath}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Change state
          </Link>
          <Link
            to={planPath}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            What&apos;s included
          </Link>
          {/* Sales CTA: navigate to enquiry form with state+business prefilled */}
          <Link
            to={contactPath}
            className="flex items-center gap-2 font-medium text-primary underline-offset-2 hover:underline"
            aria-label="Request your custom website"
          >
            <MessageCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Want a Website Like This for Your {businessType?.name?.toLowerCase() ?? ""}?
          </Link>
        </nav>
      </div>
    </div>
  );
}
