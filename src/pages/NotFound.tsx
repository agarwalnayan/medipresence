import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "Page not found — MediPresence";
  }, []);

  return (
    <div className="flex items-center justify-center px-6 py-20">
      <div className="max-w-md text-center">
        <div className="text-primary font-mono text-6xl font-bold mb-6" aria-hidden="true">404</div>
        <h1 className="mb-4 text-2xl font-bold text-foreground">Page not found</h1>
        <p className="mb-8 text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to home
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
