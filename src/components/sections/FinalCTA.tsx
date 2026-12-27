import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

export function FinalCTA() {
  const navigate = useNavigate();

  return (
    <section className="section overflow-hidden" aria-label="Final call to action">
      <div className="container">
        <div className="rounded-2xl border border-border bg-primary text-primary-foreground shadow-lg p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full blur-3xl opacity-30 -mt-20 -mr-20"></div>
          <div className="relative z-10 max-w-2-xl">
            <h2 className="mb-4 text-2xl md:text-3xl font-bold leading-tight">
              Ready to put your healthcare business online?
            </h2>
            <p className="mb-8 text-primary-foreground opacity-90 leading-relaxed">
              Explore our live industry demonstrations or request a website for
              your pharmacy, clinic, laboratory or diagnostic centre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="w-auto text-primary-foreground"
                onClick={() => navigate("/setup")}
              >
                Create Your Healthcare Website <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                className="w-auto text-primary-foreground"
                onClick={() => navigate("/build")}
              >
                Build Your Website <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-auto border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => navigate("/solutions")}
              >
                Explore Demos
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}