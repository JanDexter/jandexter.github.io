export interface Article {
  title: string;       // 1–120 chars
  slug: string;        // 1–80 chars, [a-z0-9-]
  date: string;        // YYYY-MM-DD, valid Gregorian date 1970–2999
  summary: string;     // 0–300 chars, defaults to ""
  tags: string[];      // 0–10 items, each 1–30 chars, defaults to []
  draft: boolean;      // defaults to false
  body: string;        // Markdown content, 0–200,000 chars
  filePath: string;    // Repository-relative path of source file
}

export interface FrontmatterFields {
  title: string;
  slug: string;
  date: string;       // YYYY-MM-DD
  summary: string;
  tags: string[];
  draft: boolean;
}
