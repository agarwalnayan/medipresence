import { WHY_FEATURES } from "../../data";

export function WhyMediPresence() {
  return (
    <section id="about" className="section bg-secondary" aria-label="Why MediPresence">
      <div className="container">
        <div className="section__head">
          <h2>Why MediPresence</h2>
          <p>
            Built specifically for independent healthcare businesses in India —
            not a generic website builder.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {WHY_FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: (typeof WHY_FEATURES)[number] }) {
  return (
    <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
      <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {feature.body}
      </p>
    </div>
  );
}
