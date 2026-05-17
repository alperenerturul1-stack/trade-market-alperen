import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { ContentMeta, ContentType } from "@/types/content";

const CONTENT_ROOT = path.join(process.cwd(), "content");

const TYPE_DIR: Record<ContentType, string> = {
  education:  "education",
  indicator:  "indicators",
  blog:       "blog",
  changelog:  "changelog",
};

function parseFile(filePath: string, type: ContentType): ContentMeta {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const slug = path.basename(filePath, ".mdx");

  return {
    id:          data.id ?? slug,
    slug,
    title:       data.title ?? "",
    description: data.description ?? "",
    thumbnail:   data.thumbnail ?? "/images/placeholder.png",
    category:    data.category ?? type,
    tags:        data.tags ?? [],
    videoUrl:    data.videoUrl,
    isPremium:   data.isPremium ?? false,
    createdAt:   data.createdAt ?? new Date().toISOString(),
    updatedAt:   data.updatedAt ?? new Date().toISOString(),
    readingTime: Math.ceil(readingTime(content).minutes),
    type,
  };
}

export function getContentList(type: ContentType): ContentMeta[] {
  const dir = path.join(CONTENT_ROOT, TYPE_DIR[type]);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parseFile(path.join(dir, f), type))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getContentBySlug(type: ContentType, slug: string) {
  const filePath = path.join(CONTENT_ROOT, TYPE_DIR[type], `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: parseFile(filePath, type),
    source: content,
  };
}

export function getAllContent(): ContentMeta[] {
  const types: ContentType[] = ["education", "indicator", "blog", "changelog"];
  return types.flatMap(getContentList);
}
