import { describe, it, expect } from 'vitest';
import { printFrontmatter } from './frontmatter-printer';
import type { FrontmatterFields } from './types';

describe('printFrontmatter', () => {
  it('produces the expected output for a typical article', () => {
    const fields: FrontmatterFields = {
      title: 'Hello World',
      slug: 'hello-world',
      date: '2025-01-15',
      summary: 'A test post',
      tags: ['meta', 'announcement'],
      draft: false,
    };

    const expected = `---
title: "Hello World"
slug: "hello-world"
date: "2025-01-15"
summary: "A test post"
tags: ["meta", "announcement"]
draft: false
---
`;

    expect(printFrontmatter(fields)).toBe(expected);
  });

  it('handles empty summary', () => {
    const fields: FrontmatterFields = {
      title: 'No Summary',
      slug: 'no-summary',
      date: '2025-06-01',
      summary: '',
      tags: ['test'],
      draft: true,
    };

    const result = printFrontmatter(fields);
    expect(result).toContain('summary: ""');
  });

  it('handles empty tags array', () => {
    const fields: FrontmatterFields = {
      title: 'No Tags',
      slug: 'no-tags',
      date: '2025-06-01',
      summary: 'A post without tags',
      tags: [],
      draft: false,
    };

    const result = printFrontmatter(fields);
    expect(result).toContain('tags: []');
  });

  it('escapes double quotes in strings', () => {
    const fields: FrontmatterFields = {
      title: 'She said "hello"',
      slug: 'she-said-hello',
      date: '2025-01-01',
      summary: 'A "quoted" summary',
      tags: ['tag "with" quotes'],
      draft: false,
    };

    const result = printFrontmatter(fields);
    expect(result).toContain('title: "She said \\"hello\\""');
    expect(result).toContain('summary: "A \\"quoted\\" summary"');
    expect(result).toContain('"tag \\"with\\" quotes"');
  });

  it('escapes newlines in strings', () => {
    const fields: FrontmatterFields = {
      title: 'Line1\nLine2',
      slug: 'multiline',
      date: '2025-01-01',
      summary: 'First\nSecond',
      tags: [],
      draft: false,
    };

    const result = printFrontmatter(fields);
    expect(result).toContain('title: "Line1\\nLine2"');
    expect(result).toContain('summary: "First\\nSecond"');
  });

  it('produces byte-identical output for the same input (deterministic)', () => {
    const fields: FrontmatterFields = {
      title: 'Determinism Check',
      slug: 'determinism-check',
      date: '2025-03-20',
      summary: 'Testing deterministic output',
      tags: ['alpha', 'beta', 'gamma'],
      draft: true,
    };

    const result1 = printFrontmatter(fields);
    const result2 = printFrontmatter(fields);
    const result3 = printFrontmatter(fields);

    expect(result1).toBe(result2);
    expect(result2).toBe(result3);
  });

  it('outputs fields in the exact fixed order: title, slug, date, summary, tags, draft', () => {
    const fields: FrontmatterFields = {
      title: 'Order Test',
      slug: 'order-test',
      date: '2025-01-01',
      summary: 'Testing order',
      tags: ['a'],
      draft: false,
    };

    const result = printFrontmatter(fields);
    const lines = result.split('\n');

    expect(lines[0]).toBe('---');
    expect(lines[1]).toMatch(/^title:/);
    expect(lines[2]).toMatch(/^slug:/);
    expect(lines[3]).toMatch(/^date:/);
    expect(lines[4]).toMatch(/^summary:/);
    expect(lines[5]).toMatch(/^tags:/);
    expect(lines[6]).toMatch(/^draft:/);
    expect(lines[7]).toBe('---');
  });

  it('includes opening and closing --- delimiters', () => {
    const fields: FrontmatterFields = {
      title: 'Delimiters',
      slug: 'delimiters',
      date: '2025-01-01',
      summary: '',
      tags: [],
      draft: false,
    };

    const result = printFrontmatter(fields);
    expect(result.startsWith('---\n')).toBe(true);
    expect(result.endsWith('---\n')).toBe(true);
  });

  it('renders draft: true as lowercase', () => {
    const fields: FrontmatterFields = {
      title: 'Draft',
      slug: 'draft',
      date: '2025-01-01',
      summary: '',
      tags: [],
      draft: true,
    };

    const result = printFrontmatter(fields);
    expect(result).toContain('draft: true');
  });

  it('renders draft: false as lowercase', () => {
    const fields: FrontmatterFields = {
      title: 'Published',
      slug: 'published',
      date: '2025-01-01',
      summary: '',
      tags: [],
      draft: false,
    };

    const result = printFrontmatter(fields);
    expect(result).toContain('draft: false');
  });

  it('escapes backslashes in strings', () => {
    const fields: FrontmatterFields = {
      title: 'Path: C:\\Users\\test',
      slug: 'backslash-test',
      date: '2025-01-01',
      summary: '',
      tags: [],
      draft: false,
    };

    const result = printFrontmatter(fields);
    expect(result).toContain('title: "Path: C:\\\\Users\\\\test"');
  });
});
