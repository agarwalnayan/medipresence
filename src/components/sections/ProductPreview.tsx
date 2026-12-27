import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import { CONTACT } from "../../config/contact";

/**
 * Product preview.
 * A framed preview showing what an individual healthcare business website can
 * look like — here, a sample clinic website rendered inside a browser frame.
 */

export function ProductPreview() {
  const navigate = useNavigate();

  return (
    <section className="section bg-secondary" aria-label="Product preview">
      <div className="container">
        <div className="section__head">
          <h2>See your business online</h2>
          <p>
            A preview of a clinic website built with MediPresence. Every
            industry demonstration follows the same polished, mobile-friendly
            structure.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-1 bg-border rounded-[1.5rem] blur-md"></div>
          <div className="relative rounded-[1.5rem] border border-border bg-white shadow-2xl overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 px-5 py-3 border-b border-border bg-muted/[30]">
              {[ "#f5f5f5", "#f5f5f5", "#f5f5f5" ].map((_, i) => (
                <div key={i} className="h-1.5 w-1.5 rounded-full bg-border" />
              ))}
            </div>

            <PreviewWebsite />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button variant="outline" onClick={() => navigate("/build?business=clinic")}>
            Explore the clinic demo — choose your state
          </Button>
        </div>
      </div>
    </section>
  );
}

function PreviewWebsite() {
  return (
    <div className="p-8 md:p-12" role="img" aria-label="Illustrative sample preview of a clinic website layout built with MediPresence — not a live page">
      <nav className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-[10px] font-bold">
            MP
          </span>
          <span className="font-semibold text-foreground">City Clinic</span>
        </div>
        <div className="hidden md:flex gap-6 text-xs font-medium text-muted-foreground" aria-hidden="true">
          <span>Services</span>
          <span>Doctors</span>
          <span>Appointments</span>
          <span>Contact</span>
        </div>
        <span className="hidden sm:inline-flex items-center rounded-md border border-border px-3 py-1.5 text-[11px] font-medium text-foreground">
          Appointment enquiry
        </span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-end">
        <div className="lg:pr-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-semibold mb-4 border border-border">
            Now accepting new patients
          </span>
          <h2 className="mb-4 text-[1.8rem] lg:text-[2.2rem] font-bold text-foreground leading-tight">
            Caring for your family,&nbsp;<br />
            <span className="text-primary">every step of the way.</span>
          </h2>
          <p className="mb-6 text-muted-foreground text-sm leading-relaxed">
            Multispeciality clinic offering general medicine, paediatrics and preventive care. Book your visit online today.
          </p>
          <div className="flex gap-3">
            <Button size="sm">Book Appointment</Button>
            <Button variant="outline" size="sm">WhatsApp: {CONTACT.whatsappNumber}</Button>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="relative h-64 rounded-xl border border-border bg-secondary overflow-hidden">
            <img
              src="/assets/home/clinic-preview.jpg"
              alt="Doctor reviewing a medical chart with a patient during a consultation"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <h3 className="mb-6 text-sm font-semibold text-foreground uppercase tracking-wider">Services</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {["General Consultation", "Paediatrics", "Health Check-ups", "Vaccinations"].map((service) => (
            <div key={service} className="rounded-lg border border-border bg-white p-4 text-center shadow-sm">
              <span className="text-xs font-medium text-muted-foreground">{service}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}