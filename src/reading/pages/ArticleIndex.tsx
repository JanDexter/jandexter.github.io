import { Link } from "react-router";
import type { Article } from "@/shared/lib/types";
import { MetaHead } from "@/shared/components/MetaHead";
import { getReadingLandingMeta } from "@/shared/lib/meta-helpers";

interface ArticleIndexProps {
  articles: Article[];
}

/**
 * Truncates a string to `maxLen` characters. If truncated, appends "…".
 */
function truncateSummary(summary: string, maxLen: number = 300): string {
  if (summary.length <= maxLen) return summary;
  return summary.slice(0, maxLen) + "…";
}

/**
 * Sorts articles by date descending, then by title ascending (case-insensitive).
 */
function sortArticles(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    // Date descending
    if (a.date > b.date) return -1;
    if (a.date < b.date) return 1;
    // Title ascending, case-insensitive
    const titleA = a.title.toLowerCase();
    const titleB = b.title.toLowerCase();
    if (titleA < titleB) return -1;
    if (titleA > titleB) return 1;
    return 0;
  });
}

/**
 * ArticleIndex — renders a list of non-draft articles as neobrutalist cards.
 *
 * Each entry is a keyboard-focusable link to `/{slug}` showing:
 * - Title (Space Grotesk)
 * - Date in YYYY-MM-DD (Space Mono)
 * - Summary truncated to 300 chars
 * - Tags in frontmatter order (Space Mono)
 *
 * Articles are sorted by date descending, ties broken by title ascending (case-insensitive).
 * Draft articles are excluded entirely.
 */
export function ArticleIndex({ articles = [] }: ArticleIndexProps) {
  const publishedArticles = articles.filter((article) => !article.draft);
  const sortedArticles = sortArticles(publishedArticles);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <MetaHead meta={getReadingLandingMeta()} />
      <h1
        className="text-3xl font-bold mb-8"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Articles
      </h1>

      {sortedArticles.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">
          No articles published yet.
        </p>
      ) : (
        <ul className="space-y-6 list-none p-0 m-0">
          {sortedArticles.map((article) => (
            <li key={article.slug}>
              <Link
                to={`/${article.slug}`}
                className="block bg-card border-3 border-primary p-5 shadow-[5px_5px_0px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_0px_#1a1a1a] hover:translate-x-[3px] hover:translate-y-[3px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary no-underline text-card-foreground"
              >
                <div className="flex flex-col gap-2">
                  {/* Title */}
                  <h2
                    className="text-xl font-bold m-0"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {article.title}
                  </h2>

                  {/* Date */}
                  <time
                    dateTime={article.date}
                    className="text-sm text-muted-foreground"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    {article.date}
                  </time>

                  {/* Summary */}
                  {article.summary.trim().length > 0 && (
                    <p className="text-sm text-foreground/80 m-0 leading-relaxed">
                      {truncateSummary(article.summary)}
                    </p>
                  )}

                  {/* Tags */}
                  {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 border border-primary bg-muted font-medium"
                          style={{ fontFamily: "'Space Mono', monospace" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
