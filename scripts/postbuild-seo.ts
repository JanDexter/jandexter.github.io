/**
 * Post-build SEO script:
 * 1. Prerenders the full React portfolio into dist/index.html so search engines
 *    index #articles, #free-skill-builder-premium, and all portfolio sections.
 * 2. Writes dist/sitemap.xml for https://jandexter.me/.
 *
 * Usage: tsx scripts/postbuild-seo.ts
 */

import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";

const ROOT_DIR = path.resolve(import.meta.dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SITE_ORIGIN = "https://jandexter.me";

function buildSitemapXml(lastmod: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_ORIGIN}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

async function main(): Promise<void> {
  const indexPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Expected built HTML at ${indexPath}. Run Vite build first.`);
  }

  const vite = await createServer({
    root: ROOT_DIR,
    configFile: path.join(ROOT_DIR, "vite.config.portfolio.ts"),
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  });

  try {
    const ssrModule = (await vite.ssrLoadModule("/src/portfolio/ssr.tsx")) as {
      renderAppToHtml: () => string;
    };
    const appHtml = ssrModule.renderAppToHtml();

    const distHtml = fs.readFileSync(indexPath, "utf8");
    const rootPattern = /<div id="root">\s*<\/div>/;
    if (!rootPattern.test(distHtml)) {
      throw new Error('Could not find empty <div id="root"></div> placeholder in dist/index.html');
    }

    const prerenderedHtml = distHtml.replace(
      rootPattern,
      `<div id="root">${appHtml}</div>`
    );
    fs.writeFileSync(indexPath, prerenderedHtml, "utf8");

    const lastmod = new Date().toISOString().split("T")[0];
    fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), buildSitemapXml(lastmod), "utf8");

    console.log("✓ Prerendered dist/index.html");
    console.log("✓ Generated dist/sitemap.xml");
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
