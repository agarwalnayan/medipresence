import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "../data";

export default function Solutions() {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "Industry solutions — MediPresence";
  }, []);

  return (
    <section className="section">
      <div className="container">
        <h1 className="mb-4">Industry solutions</h1>
        <p className="mb-8 text-muted-foreground max-w-2xl">
          Choose your business type, then select Uttar Pradesh or Maharashtra.
          Each demonstration shows a complete, state-aware website structure with
          only the modules that belong to that business type.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((industry) => (
            <SolutionCard
              key={industry.id}
              industry={industry}
              navigate={navigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionCard({
  industry,
  navigate,
}: {
  industry: (typeof INDUSTRIES)[number];
  navigate: ReturnType<typeof useNavigate>;
}) {
  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary">
        <img
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={industry.image}
          alt={industry.imageAlt}
          loading="lazy"
        />
        <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/90 backdrop-blur border border-border shadow-sm text-primary text-xs font-semibold">
          {industry.name}
        </div>
      </div>
      <CardContent className="pb-4">
        <CardHeader>
          <CardTitle className="text-lg">{industry.name}</CardTitle>
        </CardHeader>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {industry.description}
        </p>
        <ul className="space-y-1.5 mb-6">
          {industry.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span className="mt-0.5 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-accent">
                <span className="text-[10px] text-white">{idx + 1}</span>
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardContent className="pt-0 pb-0">
        <Button
          variant="outline"
          className="w-full text-sm py-2"
          onClick={() => navigate(industry.route)}
        >
          Explore {industry.name} demo{" "}
          <ArrowRight className="ml-2 h-3 w-3" aria-hidden="true" />
        </Button>
      </CardContent>
    </Card>
  );
}
