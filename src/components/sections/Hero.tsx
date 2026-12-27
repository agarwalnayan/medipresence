import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import { Play, Phone, Clock, MapPin } from "lucide-react";

/**
 * Hero section.
 * A compositional layout: typography and CTAs on the left, a framed image
 * overlapping an accent panel on the right. Avoids a flat "heading beside a
 * stock photo" by layering the image with a teal accent panel and feature
 * call-outs.
 */

export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative section overflow-hidden" aria-label="Hero">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="lg:pr-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium mb-6 border border-border">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-muted-foreground"></span>
              </span>
              Live demonstration platform
            </div>

            <h1 className="mb-6">
              Your healthcare business{" "}
              <span className="text-primary">deserves a better</span>{" "}
              digital presence.
            </h1>

            <p className="mb-8 text-muted-foreground text-lg leading-relaxed max-w-lg">
              Professional websites designed for pharmacies, clinics,
              laboratories and diagnostic centres. Make your services
              accessible and your business easier to discover.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="w-auto" onClick={() => navigate("/build")}>
                Explore Demos
              </Button>
              <Button variant="outline" size="lg" className="w-auto" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>
                <Play className="h-4 w-4 mr-2" /> See How It Works
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <TrustBadge icon={<Phone className="h-5 w-5" />} label="WhatsApp-enabled" />
              <TrustBadge icon={<Clock className="h-5 w-5" />} label="Business hours" />
              <TrustBadge icon={<MapPin className="h-5 w-5" />} label="Location &amp; contact" />
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <HeroImage />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroImage() {
  const [error, setError] = useState(false);
  const src = "/assets/home/hero.jpg";

  if (error) {
    return (
      <div className="relative rounded-2xl border border-border bg-secondary shadow-lg aspect-video overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <span className="text-sm font-medium">Image unavailable</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="absolute -inset-2.5 rounded-2xl bg-accent blur opacity-25"></div>
      <div className="relative rounded-2xl border border-border bg-white shadow-lg overflow-hidden aspect-video">
        <img
          className="h-full w-full object-cover transform scale-105"
          src={src}
          alt="Doctor consulting with patient in modern clinic"
          loading="eager"
          onError={() => setError(true)}
          decoding="async"
        />
        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-foreground/85 to-transparent">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
            <div>
              <h3 className="font-semibold text-white">Ready in days, not weeks</h3>
              <p className="text-sm text-white opacity-90">
                Launch your digital presence quickly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactElement; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      {icon}
      <span>{label}</span>
    </div>
  );
}
