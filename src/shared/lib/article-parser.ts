import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Article } from './types';

export type { Article };

/**
 * Derives a URL-safe slug from a filename.
 *
 * Steps:
 * 1. Remove the trailing `.md` extension
 * 2. Convert remaining characters to lowercase
 * 3. Replace each run of one or more characters outside a–z and 0–9 with a single hyphen
 * 4. Remove leading and trailing hyphens
 * 5. Truncate to first 80 characters
 */
export function deriveSlug(filename: string): string {
  // Step 1: Remove trailing .md extension
  let slug = filename.replace(/\.md$/i, '');
  // Step 2: Convert to lowercase
  slug = slug.toLowerCase();
  // Step 3: Replace non-alphanumeric runs with a single hyphen
  slug = slug.replace(/[^a-z0-9]+/g, '-');
  // Step 4: Remove leading and trailing hyphens
  slug = slug.replace(/^-+|-+$/g, '');
  // Step 5: Truncate to 80 characters
  slug = slug.slice(0, 80);
  return slug;
}

export interface ParseError {
  filePath: string;
  field: string;
  constraint: string;
}

/**
 * Validates that a date string is a valid YYYY-MM-DD Gregorian calendar date
 * with year in range 1970–2999.
 */
function isValidDate(dateStr: string): boolean {
  // Must match YYYY-MM-DD format exactly
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return false;

  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);

  // Year range check
  if (year < 1970 || year > 2999) return false;

  // Month range check
  if (month < 1 || month > 12) return false;

  // Day range check — use Date object to validate the actual calendar date
  // Create date in UTC to avoid timezone issues
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return false;
  }

  return true;
}

/**
 * Validates the slug format: 1–80 chars, only [a-z0-9-].
 */
function isValidSlug(slug: string): boolean {
  if (slug.length < 1 || slug.length > 80) return false;
  return /^[a-z0-9-]+$/.test(slug);
}

/**
 * Determines whether a filename qualifies as an article source file:
 * - Direct child (no path separators)
 * - Has `.md` extension
 * - Filename does not start with `_`
 */
export function isArticleSourceFile(filename: string): boolean {
  // Must have .md extension
  if (!filename.endsWith('.md')) return false;
  // Must not start with underscore
  if (filename.startsWith('_')) return false;
  // Must not contain path separators (direct children only)
  if (filename.includes('/') || filename.includes('\\')) return false;
  return true;
}

/**
 * Parses all article source files from the given content directory.
 * Returns an array of validated Article objects, or throws with error details.
 *
 * @param contentDir - Path to the content/articles/ directory
 * @returns Array of validated Article objects
 * @throws Error with details about validation failures
 */
export function parseArticles(contentDir: string): Article[] {
  // Handle missing or empty directory — exit 0 with empty array
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const entries = fs.readdirSync(contentDir, { withFileTypes: true });
  const errors: ParseError[] = [];
  const articles: Article[] = [];

  // Filter to only direct children that are files with .md extension and no underscore prefix
  const articleFiles = entries.filter(
    (entry) => entry.isFile() && isArticleSourceFile(entry.name)
  );

  // If no qualifying files, return empty array
  if (articleFiles.length === 0) {
    return [];
  }

  for (const entry of articleFiles) {
    const filePath = path.join(contentDir, entry.name);
    const relativePath = path.relative(process.cwd(), filePath).replace(/\\/g, '/');

    let fileContent: string;
    try {
      fileContent = fs.readFileSync(filePath, 'utf-8');
    } catch {
      errors.push({
        filePath: relativePath,
        field: 'file',
        constraint: 'File could not be read',
      });
      continue;
    }

    // Parse frontmatter
    let parsed: matter.GrayMatterFile<string>;
    try {
      parsed = matter(fileContent);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Unknown parse error';
      errors.push({
        filePath: relativePath,
        field: 'frontmatter',
        constraint: `Malformed or unterminated frontmatter: ${message}`,
      });
      continue;
    }

    const { data, content: body } = parsed;

    // Validate required field: title
    if (data.title === undefined || data.title === null) {
      errors.push({
        filePath: relativePath,
        field: 'title',
        constraint: 'Required field missing',
      });
      continue;
    }

    const title = String(data.title).trim();
    if (title.length === 0) {
      errors.push({
        filePath: relativePath,
        field: 'title',
        constraint: 'Required field is empty after trimming whitespace',
      });
      continue;
    }

    if (title.length > 120) {
      errors.push({
        filePath: relativePath,
        field: 'title',
        constraint: `Title must be 1–120 characters, got ${title.length}`,
      });
      continue;
    }

    // Validate required field: date
    if (data.date === undefined || data.date === null) {
      errors.push({
        filePath: relativePath,
        field: 'date',
        constraint: 'Required field missing',
      });
      continue;
    }

    // gray-matter may parse date as a Date object — convert back to string
    let dateStr: string;
    if (data.date instanceof Date) {
      // Format as YYYY-MM-DD from the Date object
      const y = data.date.getFullYear();
      const m = String(data.date.getMonth() + 1).padStart(2, '0');
      const d = String(data.date.getDate()).padStart(2, '0');
      dateStr = `${y}-${m}-${d}`;
    } else {
      dateStr = String(data.date).trim();
    }

    if (dateStr.length === 0) {
      errors.push({
        filePath: relativePath,
        field: 'date',
        constraint: 'Required field is empty after trimming whitespace',
      });
      continue;
    }

    if (!isValidDate(dateStr)) {
      errors.push({
        filePath: relativePath,
        field: 'date',
        constraint: `Invalid date: must be YYYY-MM-DD, valid Gregorian calendar, year 1970–2999. Got "${dateStr}"`,
      });
      continue;
    }

    // Slug: use frontmatter slug or derive from filename
    let slug: string;
    if (data.slug !== undefined && data.slug !== null && String(data.slug).trim().length > 0) {
      slug = String(data.slug).trim();
    } else {
      slug = deriveSlug(entry.name);
    }

    if (!isValidSlug(slug)) {
      errors.push({
        filePath: relativePath,
        field: 'slug',
        constraint: `Slug must be 1–80 characters, containing only [a-z0-9-]. Got "${slug}"`,
      });
      continue;
    }

    // Summary: default to ""
    const summary = data.summary !== undefined && data.summary !== null
      ? String(data.summary)
      : '';

    if (summary.length > 300) {
      errors.push({
        filePath: relativePath,
        field: 'summary',
        constraint: `Summary must be 0–300 characters, got ${summary.length}`,
      });
      continue;
    }

    // Tags: default to []
    let tags: string[] = [];
    if (data.tags !== undefined && data.tags !== null) {
      if (!Array.isArray(data.tags)) {
        errors.push({
          filePath: relativePath,
          field: 'tags',
          constraint: 'Tags must be an array',
        });
        continue;
      }
      tags = data.tags.map((t: unknown) => String(t));
    }

    if (tags.length > 10) {
      errors.push({
        filePath: relativePath,
        field: 'tags',
        constraint: `Tags must have 0–10 items, got ${tags.length}`,
      });
      continue;
    }

    const invalidTag = tags.find((t) => t.length < 1 || t.length > 30);
    if (invalidTag !== undefined) {
      errors.push({
        filePath: relativePath,
        field: 'tags',
        constraint: `Each tag must be 1–30 characters, got "${invalidTag}" (${invalidTag.length} chars)`,
      });
      continue;
    }

    // Draft: default to false
    const draft = data.draft === true;

    // Body validation
    if (body.length > 200_000) {
      errors.push({
        filePath: relativePath,
        field: 'body',
        constraint: `Body must be 0–200,000 characters, got ${body.length}`,
      });
      continue;
    }

    articles.push({
      title,
      slug,
      date: dateStr,
      summary,
      tags,
      draft,
      body,
      filePath: relativePath,
    });
  }

  // If there are errors, report and throw
  if (errors.length > 0) {
    const errorMessages = errors.map(
      (e) => `  ${e.filePath}: [${e.field}] ${e.constraint}`
    );
    throw new Error(
      `Article parsing failed with ${errors.length} error(s):\n${errorMessages.join('\n')}`
    );
  }

  // Check for duplicate slugs
  const slugMap = new Map<string, string[]>();
  for (const article of articles) {
    const existing = slugMap.get(article.slug);
    if (existing) {
      existing.push(article.filePath);
    } else {
      slugMap.set(article.slug, [article.filePath]);
    }
  }

  const duplicates = [...slugMap.entries()].filter(([, paths]) => paths.length > 1);
  if (duplicates.length > 0) {
    const dupeMessages = duplicates.map(
      ([slug, paths]) => `  slug "${slug}" collides in: ${paths.join(', ')}`
    );
    throw new Error(
      `Duplicate slugs detected:\n${dupeMessages.join('\n')}`
    );
  }

  return articles;
}
