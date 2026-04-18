import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export type PostKind = "essay" | "note" | "talk";

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string; // ISO 8601 date
  kind: PostKind;
  readMinutes: number;
}

// Frontmatter schema. Dates are parsed as strings (quoted in YAML) so the
// interface stays serializable without an extra Date ↔ string conversion.
const postFrontmatter = z.object({
  title: z.string(),
  excerpt: z.string(),
  publishedAt: z.string(),
  kind: z.enum(["essay", "note", "talk"]),
  readMinutes: z.number().int(),
});

const POSTS_DIR = path.join(process.cwd(), "content", "writing");

export function listPosts(): Post[] {
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"));

  const posts = files.map((file): Post => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data } = matter(raw);
    const parsed = postFrontmatter.parse(data);
    return {
      slug: path.basename(file, ".mdx"),
      ...parsed,
    };
  });

  // Newest first.
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "2-digit",
});

export function formatPostDate(iso: string): string {
  return monthFormatter.format(new Date(iso));
}
