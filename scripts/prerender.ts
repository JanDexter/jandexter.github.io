/**
 * Prerender script — injects page-specific metadata into the built HTML templates.
 *
 * For each subdomain site, this script:
 * 1. Reads the Vite-built HTML shell (e.g. dist-read/index.html)
 * 2. Injects route-specific <meta> tags into the <head>
 * 3. Writes one HTML file per route into the output directory
 * 4. Produces a 404.html for Cloudflare Pages SPA fallback
 *
 * This is a "metadata injection" prerender — the React app still hydrates on the
 * client, but crawlers get correct OG/Twitter/canonical tags without JS execution.
 *
 * Usage:
 *   tsx scripts/prerender.ts reading   — prerender the reading site
 *   tsx scripts/prerender.ts projects  — prerender the projects site
 *   tsx scripts/prerender.ts           — prerender both sites
 */

import fs from 'fs';
import path from 'path';
import { parseArticles } from '../src/shared/lib/article-parser';
import {
  getReadingLandingMeta,
  getProjectsLandingMeta,
  getArticleMeta,
  type PageMeta,
} from '../src/shared/lib/meta-helpers';

// ─── Constants ──────────────────────────────────────────────────────────────

const OG_IMAGE_WIDTH = '1200';
const OG_IMAGE_HEIGHT = '630';

// ─── Meta tag generation ────────────────────────────────────────────────────

function buildMetaTags(meta: PageMeta): string {
  const tags = [
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeAttr(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeAttr(meta.canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(meta.canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`,
  ];
  return tags.join('\n    ');
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ─── HTML injection ─────────────────────────────────────────────────────────

/**
 * Injects metadata into an HTML template:
 * - Replaces the existing <title>...</title>
 * - Inserts meta tags before </head>
 */
function injectMeta(html: string, meta: PageMeta): string {
  // Replace <title>...</title>
  let result = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escapeHtml(meta.title)}</title>`
  );

  // Build meta tags string
  const metaTags = buildMetaTags(meta);

  // Insert meta tags before </head>
  result = result.replace('</head>', `    ${metaTags}\n  </head>`);

  return result;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ─── Prerender reading site ─────────────────────────────────────────────────

function prerenderReading(): void {
  const distDir = path.resolve(process.cwd(), 'dist-read');

  // Vite outputs as read.html (matching input filename). We use it as the template
  // and rename to index.html for Cloudflare Pages serving.
  const readHtmlPath = path.join(distDir, 'read.html');
  const indexHtmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(readHtmlPath) && !fs.existsSync(indexHtmlPath)) {
    console.error('✗ dist-read/read.html not found. Run build:read first.');
    process.exit(1);
  }

  // Use read.html as template if it exists, otherwise index.html (idempotent re-runs)
  const sourcePath = fs.existsSync(readHtmlPath) ? readHtmlPath : indexHtmlPath;
  const templateHtml = fs.readFileSync(sourcePath, 'utf-8');

  // Remove read.html since we'll write index.html
  if (fs.existsSync(readHtmlPath) && readHtmlPath !== indexHtmlPath) {
    fs.unlinkSync(readHtmlPath);
  }
  const contentDir = path.resolve(process.cwd(), 'content/articles');

  // Parse articles (empty array if none exist)
  let articles: ReturnType<typeof parseArticles> = [];
  try {
    articles = parseArticles(contentDir);
  } catch (err) {
    console.error('✗ Article parsing failed:', err instanceof Error ? err.message : err);
    process.exit(1);
  }

  const nonDraftArticles = articles.filter((a) => !a.draft);

  // 1. Inject reading site landing page meta into dist-read/index.html
  const indexMeta = getReadingLandingMeta();
  const indexHtml = injectMeta(templateHtml, indexMeta);
  fs.writeFileSync(indexHtmlPath, indexHtml, 'utf-8');
  console.log('  ✓ dist-read/index.html (landing page meta)');

  // 2. Create dist-read/{slug}/index.html for each non-draft article
  for (const article of nonDraftArticles) {
    const articleMeta = getArticleMeta(article);

    const articleHtml = injectMeta(templateHtml, articleMeta);
    const articleDir = path.join(distDir, article.slug);
    fs.mkdirSync(articleDir, { recursive: true });
    fs.writeFileSync(path.join(articleDir, 'index.html'), articleHtml, 'utf-8');
    console.log(`  ✓ dist-read/${article.slug}/index.html`);
  }

  // 3. Create 404.html with generic reading site meta
  const readingLanding = getReadingLandingMeta();
  const notFoundMeta: PageMeta = {
    ...readingLanding,
    title: 'Page Not Found | Read',
    robots: 'noindex, nofollow',
  };
  const notFoundHtml = injectMeta(templateHtml, notFoundMeta);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log('  ✓ dist-read/404.html');

  console.log(`  Reading site: ${nonDraftArticles.length} article pages + index + 404`);
}

// ─── Prerender projects site ────────────────────────────────────────────────

function prerenderProjects(): void {
  const distDir = path.resolve(process.cwd(), 'dist-projects');

  // Vite outputs as projects.html (matching input filename). We use it as the template
  // and rename to index.html for Cloudflare Pages serving.
  const projectsHtmlPath = path.join(distDir, 'projects.html');
  const indexHtmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(projectsHtmlPath) && !fs.existsSync(indexHtmlPath)) {
    console.error('✗ dist-projects/projects.html not found. Run build:projects first.');
    process.exit(1);
  }

  // Use projects.html as template if it exists, otherwise index.html (idempotent re-runs)
  const sourcePath = fs.existsSync(projectsHtmlPath) ? projectsHtmlPath : indexHtmlPath;
  const templateHtml = fs.readFileSync(sourcePath, 'utf-8');

  // Remove projects.html since we'll write index.html
  if (fs.existsSync(projectsHtmlPath) && projectsHtmlPath !== indexHtmlPath) {
    fs.unlinkSync(projectsHtmlPath);
  }

  // 1. Inject projects site landing page meta into dist-projects/index.html
  const indexMeta = getProjectsLandingMeta();
  const indexHtml = injectMeta(templateHtml, indexMeta);
  fs.writeFileSync(indexHtmlPath, indexHtml, 'utf-8');
  console.log('  ✓ dist-projects/index.html (landing page meta)');

  // 2. Create 404.html with generic projects site meta
  const projectsLanding = getProjectsLandingMeta();
  const notFoundMeta: PageMeta = {
    ...projectsLanding,
    title: 'Page Not Found | Projects',
    robots: 'noindex, nofollow',
  };
  const notFoundHtml = injectMeta(templateHtml, notFoundMeta);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log('  ✓ dist-projects/404.html');

  console.log('  Projects site: index + 404');
}

// ─── Main ───────────────────────────────────────────────────────────────────

function main(): void {
  const args = process.argv.slice(2);
  const target = args[0]; // "reading", "projects", or undefined (both)

  console.log('\n[prerender] Injecting metadata into HTML files...');

  if (!target || target === 'reading') {
    console.log('\n  Reading site:');
    prerenderReading();
  }

  if (!target || target === 'projects') {
    console.log('\n  Projects site:');
    prerenderProjects();
  }

  console.log('\n[prerender] Done.\n');
}

main();
