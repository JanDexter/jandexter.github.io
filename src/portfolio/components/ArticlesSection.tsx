import { motion } from "motion/react";
import { ExternalLink, Heart, MessageSquare } from "lucide-react";
import { useInView } from "./useInView";
import { articles } from "../data/articles";
import rawStats from "../data/article-stats.json";
import { BuilderCenterAd } from "./BuilderCenterAd";

const stats = rawStats as Record<string, { likes: number; comments: number }>;

export function ArticlesSection() {
  const { ref, inView } = useInView(0.1);
  return (
    <section id="articles" className="min-h-screen scroll-mt-6 py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={false}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
          className="mb-8"
        >
          <div className="inline-block bg-[#F7CC47] text-[#1a1a1a] border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="text-sm">// ARTICLES</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>Articles and Technical Writing</h2>
        </motion.div>

        <BuilderCenterAd />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article, i) => (
            <motion.article
              key={article.url}
              id={article.id}
              initial={false}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
              className="relative scroll-mt-8 text-card-foreground bg-card border-3 border-primary p-6 shadow-[6px_6px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#1a1a1a] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            >
              <time
                dateTime={article.date}
                className="block text-xs uppercase tracking-[0.15em] text-muted-foreground"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {article.displayDate}
              </time>
              <h3 className="mt-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-inherit no-underline after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
                >
                  {article.title}
                </a>
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.12em]" style={{ fontFamily: "'Space Mono', monospace" }}>
                {article.platform}
              </p>
              <p className="mt-3 text-sm text-muted-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {article.summary}
              </p>
              {article.featuredIn && (
                <p className="mt-3 text-sm text-muted-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Featured in AWS Builder Center’s{" "}
                  <a
                    href={article.featuredIn.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="relative z-10 text-card-foreground underline underline-offset-2"
                  >
                    {article.featuredIn.title}
                  </a>
                </p>
              )}
              {stats[article.url] && (
                <p className="mt-4 flex items-center gap-4 text-xs text-muted-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>
                  <span className="inline-flex items-center gap-1" title="Likes on AWS Builder Center">
                    <Heart size={14} aria-hidden="true" /> {stats[article.url].likes}<span className="sr-only"> likes</span>
                  </span>
                  <span className="inline-flex items-center gap-1" title="Comments on AWS Builder Center">
                    <MessageSquare size={14} aria-hidden="true" /> {stats[article.url].comments}<span className="sr-only"> comments</span>
                  </span>
                </p>
              )}
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-bold" style={{ fontFamily: "'Space Mono', monospace" }}>
                Read on AWS Builder Center <ExternalLink size={14} aria-hidden="true" />
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
