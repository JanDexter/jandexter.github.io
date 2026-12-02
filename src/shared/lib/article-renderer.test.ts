import { describe, it, expect } from 'vitest';
import { renderMarkdown } from './article-renderer';

describe('article-renderer', () => {
  describe('basic Markdown rendering', () => {
    it('renders headings', () => {
      const result = renderMarkdown('# Hello\n\nSome **bold** text');
      expect(result).toContain('<h1>Hello</h1>');
      expect(result).toContain('<strong>bold</strong>');
    });

    it('renders h2 through h6', () => {
      const md = '## H2\n\n### H3\n\n#### H4\n\n##### H5\n\n###### H6';
      const result = renderMarkdown(md);
      expect(result).toContain('<h2>H2</h2>');
      expect(result).toContain('<h3>H3</h3>');
      expect(result).toContain('<h4>H4</h4>');
      expect(result).toContain('<h5>H5</h5>');
      expect(result).toContain('<h6>H6</h6>');
    });

    it('renders paragraphs', () => {
      const result = renderMarkdown('First paragraph.\n\nSecond paragraph.');
      expect(result).toContain('<p>First paragraph.</p>');
      expect(result).toContain('<p>Second paragraph.</p>');
    });

    it('renders bold and italic', () => {
      const result = renderMarkdown('**bold** and *italic* and ***both***');
      expect(result).toContain('<strong>bold</strong>');
      expect(result).toContain('<em>italic</em>');
    });

    it('renders links with safe href', () => {
      const result = renderMarkdown('[Example](https://example.com)');
      expect(result).toContain('<a');
      expect(result).toContain('href="https://example.com"');
      expect(result).toContain('Example</a>');
    });

    it('renders fenced code blocks with language', () => {
      const md = '```typescript\nconst x = 1;\n```';
      const result = renderMarkdown(md);
      expect(result).toContain('<pre>');
      expect(result).toContain('<code');
      expect(result).toContain('const x = 1;');
    });

    it('renders inline code', () => {
      const result = renderMarkdown('Use `console.log()` to debug.');
      expect(result).toContain('<code>console.log()</code>');
    });

    it('renders unordered lists', () => {
      const md = '- Item 1\n- Item 2\n- Item 3';
      const result = renderMarkdown(md);
      expect(result).toContain('<ul>');
      expect(result).toContain('<li>Item 1</li>');
      expect(result).toContain('<li>Item 2</li>');
      expect(result).toContain('<li>Item 3</li>');
    });

    it('renders ordered lists', () => {
      const md = '1. First\n2. Second\n3. Third';
      const result = renderMarkdown(md);
      expect(result).toContain('<ol>');
      expect(result).toContain('<li>First</li>');
      expect(result).toContain('<li>Second</li>');
    });

    it('renders nested lists', () => {
      const md = '- Level 1\n  - Level 2\n    - Level 3';
      const result = renderMarkdown(md);
      expect(result).toContain('<ul>');
      expect(result).toContain('Level 1');
      expect(result).toContain('Level 2');
      expect(result).toContain('Level 3');
    });

    it('renders blockquotes', () => {
      const result = renderMarkdown('> This is a quote');
      expect(result).toContain('<blockquote>');
      expect(result).toContain('This is a quote');
    });

    it('renders tables', () => {
      const md = '| Header 1 | Header 2 |\n|----------|----------|\n| Cell 1 | Cell 2 |';
      const result = renderMarkdown(md);
      expect(result).toContain('<table>');
      expect(result).toContain('<th>Header 1</th>');
      expect(result).toContain('<td>Cell 1</td>');
    });

    it('renders images', () => {
      const result = renderMarkdown('![Alt text](https://example.com/img.png)');
      expect(result).toContain('<img');
      expect(result).toContain('src="https://example.com/img.png"');
      expect(result).toContain('alt="Alt text"');
    });
  });

  describe('XSS sanitization', () => {
    it('removes script elements and preserves text content', () => {
      const md = 'Hello <script>alert("xss")</script> world';
      const result = renderMarkdown(md);
      expect(result).not.toContain('<script');
      expect(result).not.toContain('</script>');
      // Text content should be preserved
      expect(result).toContain('alert');
    });

    it('removes javascript: URLs from links', () => {
      const md = '[click me](javascript:alert("xss"))';
      const result = renderMarkdown(md);
      expect(result).not.toContain('javascript:');
      // Link text should still be present
      expect(result).toContain('click me');
    });

    it('removes on* event handler attributes', () => {
      const md = '<div onclick="alert(1)">content</div>';
      const result = renderMarkdown(md);
      expect(result).not.toContain('onclick');
      expect(result).not.toContain('alert(1)');
    });

    it('removes onload attributes from images', () => {
      const md = '<img src="x.png" onload="alert(1)">';
      const result = renderMarkdown(md);
      expect(result).not.toContain('onload');
    });

    it('removes javascript: from src attributes', () => {
      const md = '<img src="javascript:alert(1)">';
      const result = renderMarkdown(md);
      expect(result).not.toContain('javascript:');
    });

    it('handles multiple dangerous constructs in one document', () => {
      const md = [
        '# Safe heading',
        '',
        '<script>evil()</script>',
        '',
        '[bad link](javascript:void(0))',
        '',
        '<div onclick="hack()">safe text</div>',
        '',
        'Normal paragraph.',
      ].join('\n');
      const result = renderMarkdown(md);
      expect(result).toContain('<h1>Safe heading</h1>');
      expect(result).toContain('Normal paragraph.');
      expect(result).not.toContain('<script');
      expect(result).not.toContain('javascript:');
      expect(result).not.toContain('onclick');
    });

    it('preserves safe links while stripping dangerous ones', () => {
      const md = '[safe](https://example.com) and [bad](javascript:alert(1))';
      const result = renderMarkdown(md);
      expect(result).toContain('href="https://example.com"');
      expect(result).not.toContain('javascript:');
      // Both link texts should be preserved
      expect(result).toContain('safe');
      expect(result).toContain('bad');
    });
  });

  describe('output format', () => {
    it('does not wrap output in html or body tags', () => {
      const result = renderMarkdown('# Hello');
      expect(result).not.toContain('<html');
      expect(result).not.toContain('<body');
      expect(result).not.toContain('<!DOCTYPE');
    });

    it('returns empty string for empty input', () => {
      const result = renderMarkdown('');
      expect(result).toBe('');
    });
  });
});
