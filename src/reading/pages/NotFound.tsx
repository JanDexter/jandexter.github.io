import { Link } from "react-router";

/**
 * 404 page for the Reading site.
 *
 * Renders a not-found message with a link back to the article index.
 * This component deliberately exposes no article content (title, summary,
 * tags, or body) — it is also used when a draft article slug is requested,
 * ensuring no draft content is leaked.
 *
 * @see Requirements 2.7, 5.9, 6.8
 */
export function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-center">
      <h1
        className="text-3xl font-bold mb-4"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        404
      </h1>
      <p
        className="text-lg text-muted-foreground mb-8"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        No article exists at this path.
      </p>
      <Link
        to="/"
        className="inline-block px-4 py-2 text-sm font-bold border-2 border-primary bg-primary text-primary-foreground hover:shadow-[3px_3px_0px_0px_#C8FF00] transition-all"
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        Back to Articles
      </Link>
    </div>
  );
}
