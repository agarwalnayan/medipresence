import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/Card";
import { Button } from "../ui/Button";
import { INDUSTRIES } from "../../data";

export function IndustrySolutions() {
  return (
    <section id="industry-solutions" className="section" aria-label="Industry solutions">
      <div className="container">
        <div className="section__head">
          <h2>Solutions for every healthcare business</h2>
          <p>
            Professionally designed websites tailored to the way pharmacies,
            clinics, laboratories and diagnostic centres actually work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustryCard({ industry }: { industry: (typeof INDUSTRIES)[number] }) {
  const navigate = useNavigate();

  return (
    <Card className="flex flex-col hover:shadow-md transition-shadow group">
      <div className="relative overflow-hidden aspect-[4/3] bg-secondary group">
        <img
          className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          src={industry.image}
          alt={industry.imageAlt}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/90 backdrop-blur-sm border border-border shadow-sm text-primary text-xs font-semibold">
          <span className="relative flex h-1.5 w-1.5 rounded-full bg-primary"></span>
          {industry.name}
        </div>
      </div>

      <CardContent className="pb-4">
        <CardHeader>
          <CardTitle className="text-base">{industry.name}</CardTitle>
          <CardDescription className="text-sm leading-relaxed">
            {industry.description}
          </CardDescription>
        </CardHeader>

        <ul className="space-y-2 mb-6">
          {industry.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground leading-snug">
              <span className="mt-0.5 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-accent">
                <span className="text-[10px] text-white">{idx + 1}</span>
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button
          variant="outline"
          className="w-full text-xs py-2"
          onClick={() => navigate(industry.route)}
        >
          Explore {industry.name} demo <ArrowRight className="ml-2 h-3 w-3" />
        </Button>
      </CardFooter>
    </Card>
  );
}
