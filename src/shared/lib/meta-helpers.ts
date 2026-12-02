import type { Article } from './types';

/**
 * PageMeta describes the metadata required for every page across all sites.
 */
export interface PageMeta {
  title: string;             // 10–60 chars
  description: string;       // 50–160 chars
  canonicalUrl: string;      // Absolute https:// URL
  ogType: 'website' | 'article';
  ogImage: string;           // Absolute https:// URL, 1200×630
  ogImageAlt: string;        // 1–125 chars
  robots: string;            // "index, follow"
}

// ─── Constants ──────────────────────────────────────────────────────────────

const OG_IMAGE = 'https://jandexter.me/img/og-preview.jpg';
const OG_IMAGE_ALT = 'Jan Dexter Diaz portfolio preview';

const READING_SITE_URL = 'https://read.jandexter.me';
const PROJECTS_SITE_URL = 'https://projects.jandexter.me';

const READING_SITE_TITLE = 'Read | Jan Dexter Diaz';
const READING_SITE_DESCRIPTION =
  'Articles on software engineering, web development, and building digital products by Jan Dexter Diaz.';

const PROJECTS_SITE_TITLE = 'Projects | Jan Dexter Diaz';
const PROJECTS_SITE_DESCRIPTION =
  'Software projects and creative work by Jan Dexter Diaz \u2014 from health tech PWAs to data analytics dashboards.';

// ─── stripMarkdown ──────────────────────────────────────────────────────────

/**
 * Strips Markdown formatting from text to produce plain text suitable for
 * meta descriptions.
 *
 * Handles: headings, bold/italic, inline code, links, images, blockquotes,
 * list markers, fenced code block delimiters, and HTML tags.
 */
export function stripMarkdown(markdown: string): string {
  return markdown
    // Remove images (before links so ![alt](url) doesn't become a link)
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    // Remove links, keep text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Remove headings
    .replace(/^#{1,6}\s+/gm, '')
    // Remove bold/italic markers
    .replace(/(\*{1,3}|_{1,3})(.*?)\1/g, '$2')
    // Remove inline code
    .replace(/`([^`]+)`/g, '$1')
    // Remove blockquote markers
    .replace(/^>\s+/gm, '')
    // Remove list markers
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    // Remove fenced code block delimiters
    .replace(/^```[^\n]*$/gm, '')
    // Remove HTML tags
    .replace(/<[^>]+>/g, '')
    // Collapse whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

// ─── Helper functions ───────────────────────────────────────────────────────

/**
 * Returns PageMeta for the Reading site landing page.
 */
export function getReadingLandingMeta(): PageMeta {
  return {
    title: READING_SITE_TITLE,
    description: READING_SITE_DESCRIPTION,
    canonicalUrl: `${READING_SITE_URL}/`,
    ogType: 'website',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
    robots: 'index, follow',
  };
}

/**
 * Returns PageMeta for the Projects site landing page.
 */
export function getProjectsLandingMeta(): PageMeta {
  return {
    title: PROJECTS_SITE_TITLE,
    description: PROJECTS_SITE_DESCRIPTION,
    canonicalUrl: `${PROJECTS_SITE_URL}/`,
    ogType: 'website',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
    robots: 'index, follow',
  };
}

/**
 * Derives a meta description for an article page.
 *
 * Fallback logic:
 * 1. Use summary if non-empty (truncated to 160 chars)
 * 2. Fall back to first 160 chars of body text stripped of Markdown
 * 3. Fall back to the Reading site landing page description
 */
function deriveArticleDescription(summary: string, body: string): string {
  const trimmedSummary = summary.trim();
  if (trimmedSummary.length > 0) {
    return trimmedSummary.slice(0, 160);
  }

  const plainBody = stripMarkdown(body);
  if (plainBody.length > 0) {
    return plainBody.slice(0, 160);
  }

  return READING_SITE_DESCRIPTION;
}

/**
 * Derives a page title from an article title, truncated to 60 chars.
 * If truncation is needed, appends "..." for readability.
 */
function deriveArticleTitle(articleTitle: string): string {
  if (articleTitle.length <= 60) {
    return articleTitle;
  }
  return articleTitle.slice(0, 57) + '...';
}

/**
 * Returns PageMeta for a single article page.
 *
 * Uses the article's title (truncated to 60 chars), derives description from
 * summary with fallback to stripped body text, and sets canonical URL to
 * https://read.jandexter.me/{slug}.
 */
export function getArticleMeta(article: Article): PageMeta {
  return {
    title: deriveArticleTitle(article.title),
    description: deriveArticleDescription(article.summary, article.body),
    canonicalUrl: `${READING_SITE_URL}/${article.slug}`,
    ogType: 'article',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
    robots: 'index, follow',
  };
}
