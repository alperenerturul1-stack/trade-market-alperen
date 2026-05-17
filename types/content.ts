export type ContentType = "education" | "indicator" | "blog" | "changelog";

export interface ContentMeta {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  tags: string[];
  videoUrl?: string;
  isPremium: boolean;
  createdAt: string;
  updatedAt: string;
  readingTime?: number;
  type: ContentType;
}

export interface ContentWithBody extends ContentMeta {
  body: string;
}
