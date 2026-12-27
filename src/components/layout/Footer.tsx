import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { NAV_LINKS, INDUSTRIES, DISCLAIMER, SITE } from "../../data";
import { CONTACT } from "../../config/contact";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-12 pb-8 md:pt-16 md:pb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground font-semibold text-sm shadow-sm">
                MP
              </span>
              <span className="font-bold text-xl tracking-tight text-foreground">
                MediPresence
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-[260px] leading-relaxed">
              Professionally designed websites for pharmacies, clinics, laboratories
              and diagnostic centres across India. Help patients and customers find
              your healthcare business online.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {NAV_LINKS.filter((l) => l.name !== "Home").map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Industry solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {INDUSTRIES.map((industry) => (
                <li key={industry.id}>
                  <Link
                    to={industry.route}
                    className="hover:text-foreground transition-colors"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions" className="hover:text-foreground transition-colors">
                  All solutions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <p className="leading-relaxed max-w-[200px]">
                  <a
                    href={`${CONTACT.waBaseUrl}/${CONTACT.whatsappNumber.replace(/^\+/, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-foreground transition-colors"
                  >
                    WhatsApp: {CONTACT.whatsappNumber}
                  </a>
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border py-8 md:py-10">
          <div className="flex flex-col gap-4 text-xs text-muted-foreground md:flex-row md:items-start md:justify-between">
            <p className="leading-relaxed md:max-w-xs">
              {SITE.name} is a frontend demonstration platform for independent
              healthcare businesses in India.
            </p>
            <p className="leading-relaxed md:max-w-2xl md:text-right">{DISCLAIMER}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
