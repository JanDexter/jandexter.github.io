/**
 * Sitemap and robots.txt generator for subdomain sites.
 *
 * Exports:
 * - generateSitemap(options) — writes sitemap.xml with <loc> entries
 * - generateRobotsTxt(options) — writes robots.txt with Sitemap directive
 *
 * Standalone usage: tsx scripts/generate-sitemap.ts
 *   Generates files for both read and projects sites into dist-read/ and dist-projects/.
 */

import fs from 'fs'
import path from 'path'
import { parseArticles } from '../src/shared/lib/article-parser'

export interface SitemapOptions {
  outDir: string
  baseUrl: string
  paths: string[]
}

export interface RobotsTxtOptions {
  outDir: string
  sitemapUrl: string
}

/**
 * Generates a sitemap.xml file with <loc> entries for each path.
 * Paths are joined with baseUrl to form absolute https:// URLs.
 */
export function generateSitemap(options: SitemapOptions): void {
  const { outDir, baseUrl, paths } = options

  const urls = paths.map((p) => {
    // Normalize: baseUrl should not have trailing slash, path should start with /
    const normalizedBase = baseUrl.replace(/\/+$/, '')
    const normalizedPath = p === '/' ? '/' : `/${p.replace(/^\/+/, '')}`
    const fullUrl = normalizedPath === '/'
      ? `${normalizedBase}/`
      : `${normalizedBase}${normalizedPath}`
    return `  <url><loc>${fullUrl}</loc></url>`
  })

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')

  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), xml, 'utf-8')
}

/**
 * Generates a robots.txt file with Allow all and a Sitemap directive.
 */
export function generateRobotsTxt(options: RobotsTxtOptions): void {
  const { outDir, sitemapUrl } = options

  const content = `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`

  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'robots.txt'), content, 'utf-8')
}

/**
 * Standalone execution: generates sitemap.xml and robots.txt for both subdomain sites.
 */
function main(): void {
  const contentDir = path.resolve(process.cwd(), 'content/articles')

  // Parse articles to get non-draft slugs
  let articles: { slug: string; draft: boolean }[] = []
  try {
    articles = parseArticles(contentDir)
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e)
    console.error(`Failed to parse articles: ${message}`)
    process.exit(1)
  }

  const nonDraftSlugs = articles
    .filter((a) => !a.draft)
    .map((a) => a.slug)

  // Reading site: index + each non-draft article slug
  const readPaths = ['/', ...nonDraftSlugs]
  const readOutDir = path.resolve(process.cwd(), 'dist-read')
  const readBaseUrl = 'https://read.jandexter.me'

  generateSitemap({ outDir: readOutDir, baseUrl: readBaseUrl, paths: readPaths })
  generateRobotsTxt({ outDir: readOutDir, sitemapUrl: `${readBaseUrl}/sitemap.xml` })

  console.log(`✓ Generated dist-read/sitemap.xml (${readPaths.length} URLs)`)
  console.log(`✓ Generated dist-read/robots.txt`)

  // Projects site: index page only
  const projectsPaths = ['/']
  const projectsOutDir = path.resolve(process.cwd(), 'dist-projects')
  const projectsBaseUrl = 'https://projects.jandexter.me'

  generateSitemap({ outDir: projectsOutDir, baseUrl: projectsBaseUrl, paths: projectsPaths })
  generateRobotsTxt({ outDir: projectsOutDir, sitemapUrl: `${projectsBaseUrl}/sitemap.xml` })

  console.log(`✓ Generated dist-projects/sitemap.xml (${projectsPaths.length} URLs)`)
  console.log(`✓ Generated dist-projects/robots.txt`)
}

// Run standalone when executed directly
const isMainModule = process.argv[1] && (
  process.argv[1].endsWith('generate-sitemap.ts') ||
  process.argv[1].endsWith('generate-sitemap')
)

if (isMainModule) {
  main()
}
