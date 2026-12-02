import type { FrontmatterFields } from './types';

/**
 * Escapes special characters within a YAML double-quoted string value.
 * Handles: backslash, double quotes, and newlines.
 */
function escapeYamlString(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n');
}

/**
 * Serializes a FrontmatterFields object into a YAML frontmatter block.
 *
 * The output includes opening and closing `---` delimiters and exactly
 * six fields in fixed order: title, slug, date, summary, tags, draft.
 *
 * Produces byte-identical output for the same input (deterministic).
 */
export function printFrontmatter(fields: FrontmatterFields): string {
  const lines: string[] = [];

  lines.push('---');
  lines.push(`title: "${escapeYamlString(fields.title)}"`);
  lines.push(`slug: "${escapeYamlString(fields.slug)}"`);
  lines.push(`date: "${escapeYamlString(fields.date)}"`);
  lines.push(`summary: "${escapeYamlString(fields.summary)}"`);

  // Tags as a YAML flow sequence with quoted strings
  if (fields.tags.length === 0) {
    lines.push('tags: []');
  } else {
    const tagValues = fields.tags
      .map((tag) => `"${escapeYamlString(tag)}"`)
      .join(', ');
    lines.push(`tags: [${tagValues}]`);
  }

  lines.push(`draft: ${fields.draft}`);
  lines.push('---');

  return lines.join('\n') + '\n';
}
