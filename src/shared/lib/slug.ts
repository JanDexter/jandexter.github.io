/**
 * Derives a URL-safe slug from a filename.
 *
 * Algorithm:
 * 1. Remove trailing `.md` extension (case-insensitive)
 * 2. Convert to lowercase
 * 3. Replace each run of non-[a-z0-9] characters with a single hyphen
 * 4. Remove leading hyphens
 * 5. Remove trailing hyphens
 * 6. Truncate to 80 characters
 * 7. Remove any trailing hyphen created by truncation
 */
export function deriveSlug(filename: string): string {
  // Step 1: Remove trailing .md extension (case-insensitive)
  let result = filename.replace(/\.md$/i, '');

  // Step 2: Convert to lowercase
  result = result.toLowerCase();

  // Step 3: Replace runs of non-[a-z0-9] characters with a single hyphen
  result = result.replace(/[^a-z0-9]+/g, '-');

  // Step 4: Remove leading hyphens
  result = result.replace(/^-+/, '');

  // Step 5: Remove trailing hyphens
  result = result.replace(/-+$/, '');

  // Step 6: Truncate to 80 characters
  result = result.slice(0, 80);

  // Step 7: Remove any trailing hyphen created by truncation
  result = result.replace(/-+$/, '');

  return result;
}
