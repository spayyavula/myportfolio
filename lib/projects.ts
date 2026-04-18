import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  details: string | null;
  tags: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  order: number;
}

// Frontmatter schema. zod v4 validates at read-time so a malformed MDX file
// fails the build loudly rather than rendering a broken card.
const projectFrontmatter = z.object({
  title: z.string(),
  summary: z.string(),
  details: z.string().nullish(),
  tags: z.array(z.string()).default([]),
  repoUrl: z.string().nullish(),
  liveUrl: z.string().nullish(),
  order: z.number().int().default(100),
});

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export function listProjects(): Project[] {
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx"));

  const projects = files.map((file): Project => {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
    const { data } = matter(raw);
    const parsed = projectFrontmatter.parse(data);
    return {
      slug: path.basename(file, ".mdx"),
      title: parsed.title,
      summary: parsed.summary,
      details: parsed.details ?? null,
      tags: parsed.tags,
      repoUrl: parsed.repoUrl ?? null,
      liveUrl: parsed.liveUrl ?? null,
      order: parsed.order,
    };
  });

  return projects.sort((a, b) => a.order - b.order);
}
