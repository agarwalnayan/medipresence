import { HOW_IT_WORKS_STEPS } from "../../data";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section" aria-label="How it works">
      <div className="container">
        <div className="section__head">
          <h2>How it works</h2>
          <p>
            A simple journey from choosing your state and business type to
            previewing a website built around what your business actually offers.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <StepCard key={step.step} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({ step }: { step: (typeof HOW_IT_WORKS_STEPS)[number] }) {
  return (
    <div className="flex flex-col items-center gap-4 max-w-[240px]">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border bg-primary text-primary-foreground font-semibold shadow-sm group">
        {step.step}
        <div className="absolute inset-0 rounded-full border border-primary opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
      </div>
      <h3 className="font-semibold text-foreground">{step.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed text-center">
        {step.body}
      </p>
    </div>
  );
}
