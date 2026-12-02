import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import type { Element, Text, Root } from 'hast';
import { visit } from 'unist-util-visit';
import { defaultSchema } from 'hast-util-sanitize';
import remarkGfm from 'remark-gfm';

/**
 * Custom rehype plugin that strips dangerous constructs while preserving
 * their text content as escaped literal text.
 *
 * Handles:
 * - <script> elements → text content preserved
 * - on* event attributes → removed
 * - javascript: URLs in href/src → attribute removed, link text preserved
 */
function rehypeStripDangerous() {
  return (tree: Root) => {
    // Replace <script> elements with their text content
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'script' && parent && typeof index === 'number') {
        const textContent = extractText(node);
        if (textContent) {
          const textNode: Text = { type: 'text', value: textContent };
          parent.children.splice(index, 1, textNode);
        } else {
          parent.children.splice(index, 1);
        }
        return index; // revisit the same index since we replaced
      }
    });

    // Remove on* attributes and javascript: URLs
    visit(tree, 'element', (node) => {
      if (!node.properties) return;

      const props = node.properties;

      // Remove on* event handler attributes
      for (const key of Object.keys(props)) {
        if (key.toLowerCase().startsWith('on')) {
          delete props[key];
        }
      }

      // Remove javascript: URLs from href and src
      if (typeof props.href === 'string' && props.href.trim().toLowerCase().startsWith('javascript:')) {
        delete props.href;
      }
      if (typeof props.src === 'string' && props.src.trim().toLowerCase().startsWith('javascript:')) {
        delete props.src;
      }
    });
  };
}

/**
 * Recursively extracts all text content from an element tree.
 */
function extractText(node: Element): string {
  let text = '';
  for (const child of node.children) {
    if (child.type === 'text') {
      text += child.value;
    } else if (child.type === 'element') {
      text += extractText(child);
    }
  }
  return text;
}

/**
 * Build a sanitization schema that's permissive enough to keep standard
 * Markdown-rendered HTML but strips scripts and event handlers.
 * We start from the default GitHub schema which already strips <script>
 * and on* attributes, then layer our custom plugin for text preservation.
 */
const sanitizeSchema = {
  ...defaultSchema,
  // Ensure script tags are stripped by the sanitizer
  tagNames: (defaultSchema.tagNames || []).filter((t) => t !== 'script'),
};

/**
 * The unified processor pipeline for converting Markdown to sanitized HTML.
 * Uses synchronous processing.
 */
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeStripDangerous)
  .use(rehypeSanitize, sanitizeSchema)
  .use(rehypeStringify);

/**
 * Converts a Markdown body string to sanitized HTML.
 *
 * The output:
 * - Contains no <script> elements
 * - Contains no attributes starting with "on" (onclick, onload, etc.)
 * - Contains no href or src values starting with "javascript:"
 * - Preserves text content of removed constructs as escaped literal text
 * - Is a fragment (no <html>/<body> wrappers)
 *
 * Supports: headings (h1-h6), paragraphs, bold/italic, links, code blocks,
 * inline code, lists (ordered, unordered, nested), blockquotes, tables, images.
 */
export function renderMarkdown(markdown: string): string {
  const result = processor.processSync(markdown);
  return String(result);
}
