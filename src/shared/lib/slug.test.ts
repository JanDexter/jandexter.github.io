import { describe, it, expect } from 'vitest';
import { deriveSlug } from './slug';

describe('deriveSlug', () => {
  it('converts a simple filename to a slug', () => {
    expect(deriveSlug('Hello World.md')).toBe('hello-world');
  });

  it('preserves hyphens and numbers in filename', () => {
    expect(deriveSlug('2024-01-15-my-post.md')).toBe('2024-01-15-my-post');
  });

  it('removes leading special characters', () => {
    expect(deriveSlug('___private.md')).toBe('private');
  });

  it('collapses multiple special characters into a single hyphen', () => {
    expect(deriveSlug('Special @#$ Characters!.md')).toBe('special-characters');
  });

  it('returns empty string for empty filename', () => {
    expect(deriveSlug('')).toBe('');
  });

  it('returns empty string for filename with only special chars', () => {
    expect(deriveSlug('!@#$%.md')).toBe('');
  });

  it('handles filename without .md extension', () => {
    expect(deriveSlug('no-extension')).toBe('no-extension');
  });

  it('removes .md case-insensitively', () => {
    expect(deriveSlug('Post.MD')).toBe('post');
  });

  it('handles unicode characters by replacing with hyphens', () => {
    expect(deriveSlug('café-résumé.md')).toBe('caf-r-sum');
  });

  it('truncates to 80 characters', () => {
    const longName = 'a'.repeat(100) + '.md';
    expect(deriveSlug(longName).length).toBeLessThanOrEqual(80);
    expect(deriveSlug(longName)).toBe('a'.repeat(80));
  });

  it('removes trailing hyphen created by truncation', () => {
    // Create a filename that when slugified, has a hyphen at position 80
    const name = 'a'.repeat(79) + '-bbb.md';
    const slug = deriveSlug(name);
    expect(slug.length).toBeLessThanOrEqual(80);
    expect(slug.endsWith('-')).toBe(false);
  });

  it('handles .md appearing in the middle of filename', () => {
    expect(deriveSlug('readme.md.bak')).toBe('readme-md-bak');
  });

  it('only removes trailing .md extension', () => {
    expect(deriveSlug('.md')).toBe('');
  });

  it('handles filename that is just ".md"', () => {
    expect(deriveSlug('.md')).toBe('');
  });

  it('handles consecutive hyphens in source becoming single hyphen', () => {
    expect(deriveSlug('foo---bar.md')).toBe('foo-bar');
  });
});
