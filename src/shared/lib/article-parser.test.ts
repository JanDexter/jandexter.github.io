import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import { parseArticles, deriveSlug, isArticleSourceFile } from './article-parser';

const TEST_DIR = path.join(process.cwd(), 'test-content-articles');

function writeArticle(filename: string, frontmatter: Record<string, unknown>, body = '') {
  const fm = Object.entries(frontmatter)
    .map(([key, value]) => {
      if (Array.isArray(value)) {
        return `${key}:\n${value.map((v) => `  - ${v}`).join('\n')}`;
      }
      if (typeof value === 'string' && value.includes('\n')) {
        return `${key}: |\n  ${value}`;
      }
      return `${key}: ${JSON.stringify(value)}`;
    })
    .join('\n');

  const content = `---\n${fm}\n---\n${body}`;
  fs.writeFileSync(path.join(TEST_DIR, filename), content, 'utf-8');
}

describe('deriveSlug', () => {
  it('converts a simple filename to a slug', () => {
    expect(deriveSlug('hello-world.md')).toBe('hello-world');
  });

  it('converts uppercase to lowercase', () => {
    expect(deriveSlug('Hello-World.md')).toBe('hello-world');
  });

  it('replaces spaces and special chars with hyphens', () => {
    expect(deriveSlug('My First Post!.md')).toBe('my-first-post');
  });

  it('collapses multiple special chars into one hyphen', () => {
    expect(deriveSlug('foo---bar___baz.md')).toBe('foo-bar-baz');
  });

  it('removes leading and trailing hyphens', () => {
    expect(deriveSlug('---hello---.md')).toBe('hello');
  });

  it('truncates to 80 characters', () => {
    const longName = 'a'.repeat(100) + '.md';
    const result = deriveSlug(longName);
    expect(result.length).toBeLessThanOrEqual(80);
  });

  it('handles filename with only special chars', () => {
    expect(deriveSlug('!!!.md')).toBe('');
  });

  it('handles unicode characters', () => {
    expect(deriveSlug('café-résumé.md')).toBe('caf-r-sum');
  });

  it('is deterministic', () => {
    const filename = 'Test Post 123!.md';
    expect(deriveSlug(filename)).toBe(deriveSlug(filename));
  });
});

describe('isArticleSourceFile', () => {
  it('accepts valid .md files', () => {
    expect(isArticleSourceFile('hello-world.md')).toBe(true);
  });

  it('rejects files without .md extension', () => {
    expect(isArticleSourceFile('hello-world.txt')).toBe(false);
    expect(isArticleSourceFile('hello-world')).toBe(false);
  });

  it('rejects files starting with underscore', () => {
    expect(isArticleSourceFile('_draft.md')).toBe(false);
  });

  it('rejects files in subdirectories', () => {
    expect(isArticleSourceFile('subdir/hello.md')).toBe(false);
  });
});

describe('parseArticles', () => {
  beforeEach(() => {
    fs.mkdirSync(TEST_DIR, { recursive: true });
  });

  afterEach(() => {
    fs.rmSync(TEST_DIR, { recursive: true, force: true });
  });

  it('returns empty array for non-existent directory', () => {
    const result = parseArticles('/non/existent/dir');
    expect(result).toEqual([]);
  });

  it('returns empty array for empty directory', () => {
    const result = parseArticles(TEST_DIR);
    expect(result).toEqual([]);
  });

  it('parses a valid article with all fields', () => {
    writeArticle('test-post.md', {
      title: 'Test Post',
      slug: 'test-post',
      date: '2024-01-15',
      summary: 'A test post.',
      tags: ['testing', 'example'],
      draft: false,
    }, 'Hello world!');

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
    expect(articles[0].title).toBe('Test Post');
    expect(articles[0].slug).toBe('test-post');
    expect(articles[0].date).toBe('2024-01-15');
    expect(articles[0].summary).toBe('A test post.');
    expect(articles[0].tags).toEqual(['testing', 'example']);
    expect(articles[0].draft).toBe(false);
    expect(articles[0].body).toBe('Hello world!');
  });

  it('applies default values for optional fields', () => {
    writeArticle('defaults.md', {
      title: 'Defaults Test',
      date: '2024-06-01',
    }, 'Body content.');

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
    expect(articles[0].summary).toBe('');
    expect(articles[0].tags).toEqual([]);
    expect(articles[0].draft).toBe(false);
  });

  it('derives slug from filename when slug field is omitted', () => {
    writeArticle('My First Post.md', {
      title: 'My First Post',
      date: '2024-03-10',
    });

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
    expect(articles[0].slug).toBe('my-first-post');
  });

  it('excludes files starting with underscore', () => {
    writeArticle('good-post.md', { title: 'Good', date: '2024-01-01' });
    fs.writeFileSync(
      path.join(TEST_DIR, '_hidden.md'),
      '---\ntitle: "Hidden"\ndate: "2024-01-01"\n---\n',
      'utf-8'
    );

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
    expect(articles[0].title).toBe('Good');
  });

  it('excludes non-.md files', () => {
    writeArticle('valid.md', { title: 'Valid', date: '2024-01-01' });
    fs.writeFileSync(path.join(TEST_DIR, 'readme.txt'), 'not an article', 'utf-8');

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
  });

  it('excludes subdirectories', () => {
    writeArticle('top-level.md', { title: 'Top Level', date: '2024-01-01' });
    const subDir = path.join(TEST_DIR, 'subdir');
    fs.mkdirSync(subDir, { recursive: true });
    fs.writeFileSync(
      path.join(subDir, 'nested.md'),
      '---\ntitle: "Nested"\ndate: "2024-01-01"\n---\n',
      'utf-8'
    );

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
    expect(articles[0].title).toBe('Top Level');
  });

  it('throws on missing title', () => {
    writeArticle('no-title.md', { date: '2024-01-01' });

    expect(() => parseArticles(TEST_DIR)).toThrow(/title/i);
  });

  it('throws on missing date', () => {
    writeArticle('no-date.md', { title: 'No Date' });

    expect(() => parseArticles(TEST_DIR)).toThrow(/date/i);
  });

  it('throws on empty title after trimming', () => {
    writeArticle('empty-title.md', { title: '   ', date: '2024-01-01' });

    expect(() => parseArticles(TEST_DIR)).toThrow(/title/i);
  });

  it('throws on invalid date format', () => {
    writeArticle('bad-date.md', { title: 'Bad Date', date: '2024/01/15' });

    expect(() => parseArticles(TEST_DIR)).toThrow(/date/i);
  });

  it('throws on invalid calendar date (Feb 30)', () => {
    writeArticle('feb30.md', { title: 'Feb 30', date: '2024-02-30' });

    expect(() => parseArticles(TEST_DIR)).toThrow(/date/i);
  });

  it('throws on year out of range (1969)', () => {
    writeArticle('old.md', { title: 'Old', date: '1969-01-01' });

    expect(() => parseArticles(TEST_DIR)).toThrow(/date/i);
  });

  it('throws on year out of range (3000)', () => {
    writeArticle('future.md', { title: 'Future', date: '3000-01-01' });

    expect(() => parseArticles(TEST_DIR)).toThrow(/date/i);
  });

  it('accepts year boundary 1970', () => {
    writeArticle('early.md', { title: 'Early', date: '1970-01-01' });

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
    expect(articles[0].date).toBe('1970-01-01');
  });

  it('accepts year boundary 2999', () => {
    writeArticle('late.md', { title: 'Late', date: '2999-12-31' });

    const articles = parseArticles(TEST_DIR);
    expect(articles).toHaveLength(1);
    expect(articles[0].date).toBe('2999-12-31');
  });

  it('throws on title exceeding 120 characters', () => {
    writeArticle('long-title.md', {
      title: 'x'.repeat(121),
      date: '2024-01-01',
    });

    expect(() => parseArticles(TEST_DIR)).toThrow(/title/i);
  });

  it('throws on summary exceeding 300 characters', () => {
    writeArticle('long-summary.md', {
      title: 'Valid',
      date: '2024-01-01',
      summary: 'x'.repeat(301),
    });

    expect(() => parseArticles(TEST_DIR)).toThrow(/summary/i);
  });

  it('throws on more than 10 tags', () => {
    writeArticle('many-tags.md', {
      title: 'Valid',
      date: '2024-01-01',
      tags: Array.from({ length: 11 }, (_, i) => `tag${i}`),
    });

    expect(() => parseArticles(TEST_DIR)).toThrow(/tags/i);
  });

  it('throws on tag exceeding 30 characters', () => {
    writeArticle('long-tag.md', {
      title: 'Valid',
      date: '2024-01-01',
      tags: ['x'.repeat(31)],
    });

    expect(() => parseArticles(TEST_DIR)).toThrow(/tags/i);
  });

  it('throws on invalid slug characters', () => {
    writeArticle('bad-slug.md', {
      title: 'Valid',
      date: '2024-01-01',
      slug: 'UPPER_CASE',
    });

    expect(() => parseArticles(TEST_DIR)).toThrow(/slug/i);
  });

  it('detects duplicate slugs', () => {
    writeArticle('post-one.md', {
      title: 'Post One',
      date: '2024-01-01',
      slug: 'same-slug',
    });
    writeArticle('post-two.md', {
      title: 'Post Two',
      date: '2024-01-02',
      slug: 'same-slug',
    });

    expect(() => parseArticles(TEST_DIR)).toThrow(/duplicate/i);
  });

  it('detects duplicate slugs from derived filenames', () => {
    // These two filenames will derive to the same slug
    writeArticle('hello world.md', { title: 'Hello World', date: '2024-01-01' });
    writeArticle('hello_world.md', { title: 'Hello World 2', date: '2024-01-02' });

    // Both derive to "hello-world"
    expect(() => parseArticles(TEST_DIR)).toThrow(/duplicate/i);
  });

  it('throws on body exceeding 200,000 characters', () => {
    writeArticle('huge-body.md', {
      title: 'Huge',
      date: '2024-01-01',
    }, 'x'.repeat(200_001));

    expect(() => parseArticles(TEST_DIR)).toThrow(/body/i);
  });

  it('includes filePath as repository-relative path', () => {
    writeArticle('path-test.md', { title: 'Path Test', date: '2024-01-01' });

    const articles = parseArticles(TEST_DIR);
    expect(articles[0].filePath).toContain('test-content-articles/path-test.md');
  });
});
