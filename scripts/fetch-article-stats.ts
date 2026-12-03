/**
 * Reads like and comment counts for each article from its AWS Builder Center
 * page and writes them to src/portfolio/data/article-stats.json.
 *
 * Builder Center has no public API. The counts come from the JSON embedded in
 * the server-rendered page, so this can break if AWS changes that format.
 * It never fails the build: an article that cannot be read keeps its previous
 * numbers (or none).
 *
 * Usage: tsx scripts/fetch-article-stats.ts
 */

import { readFileSync, writeFileSync, existsSync } from 'fs'
import { articles } from '../src/portfolio/data/articles'

const OUT = new URL('../src/portfolio/data/article-stats.json', import.meta.url)

interface Stats {
  likes: number
  comments: number
}

const COUNTS = /"tags":\[[^\]]*\],"likesCount":(\d+),"commentsCount":(\d+)/

async function readStats(url: string): Promise<Stats> {
  const res = await fetch(url, {
    headers: { 'user-agent': 'jandexter.me article-stats (+https://jandexter.me)' },
    signal: AbortSignal.timeout(20_000),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const match = COUNTS.exec(await res.text())
  if (!match) throw new Error('counts not found in page')
  return { likes: Number(match[1]), comments: Number(match[2]) }
}

async function main(): Promise<void> {
  const stats: Record<string, Stats> = existsSync(OUT)
    ? JSON.parse(readFileSync(OUT, 'utf8'))
    : {}

  for (const article of articles) {
    try {
      stats[article.url] = await readStats(article.url)
      console.log(`✓ ${article.title}: ${JSON.stringify(stats[article.url])}`)
    } catch (err) {
      console.warn(`! ${article.title}: ${(err as Error).message}; keeping previous value`)
    }
  }

  writeFileSync(OUT, JSON.stringify(stats, null, 2) + '\n')
}

main()
