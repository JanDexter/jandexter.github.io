import { useParams, Link } from "react-router";
import { renderMarkdown } from "@/shared/lib/article-renderer";
import { MetaHead } from "@/shared/components/MetaHead";
import { getArticleMeta } from "@/shared/lib/meta-helpers";
import type { Article } from "@/shared/lib/types";

interface ArticlePageProps {
  articles: Article[];
}

/**
 * ArticlePage — renders a single article at /:slug.
 *
 * Displays the article title (sole h1), date in YYYY-MM-DD, tags in Space Mono,
 * and the rendered Markdown body with prose styling.
 *
 * If the slug doesn't match any non-draft article, renders a not-found message
 * with a link back to the article index.
 *
 * @see Requirements 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8
 */
export function ArticlePage({ articles }: ArticlePageProps) {
  const { slug } = useParams<{ slug: string }>();

  const article = articles.find((a) => a.slug === slug && !a.draft);

  if (!article) {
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
          ← Back to Articles
        </Link>
      </div>
    );
  }

  const bodyHtml = renderMarkdown(article.body);

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <MetaHead meta={getArticleMeta(article)} />
      {/* Back link */}
      <Link
        to="/"
        className="inline-block mb-8 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        ← Back to Articles
      </Link>

      {/* Article header */}
      <header className="mb-8">
        <h1
          className="text-3xl sm:text-4xl font-bold mb-4 leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {article.title}
        </h1>

        {/* Date and tags */}
        <div
          className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          <time dateTime={article.date}>{article.date}</time>
          {article.tags.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-2 py-0.5 border border-border text-xs"
                >
                  {tag}
                </span>
              ))}
            </>
          )}
        </div>
      </header>

      {/* Article body */}
      <div
        className="article-body"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </article>
  );
}
