import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12 text-center">
      <h1
        className="text-3xl sm:text-4xl font-bold mb-4"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        404 — Page Not Found
      </h1>
      <p className="text-lg text-muted-foreground mb-8">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-block px-6 py-3 text-sm font-bold border-2 border-primary bg-primary text-primary-foreground hover:shadow-[3px_3px_0px_0px_#C8FF00] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        Back to Projects
      </Link>
    </div>
  );
}
