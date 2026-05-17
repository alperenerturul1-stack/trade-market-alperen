import Image from "next/image";
import Link from "next/link";
import { Lock, Clock, PlayCircle, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ContentMeta } from "@/types/content";

interface ContentCardProps {
  content: ContentMeta;
  isAuthenticated?: boolean;
  hasAccess?: boolean;
}

export function ContentCard({ content, isAuthenticated = false, hasAccess = false }: ContentCardProps) {
  const locked = content.isPremium && !hasAccess;
  const href = locked ? "/pricing" : `/academy/${content.slug}`;

  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-xl border border-border bg-bg-elevated overflow-hidden transition-all duration-300 hover:border-border-strong hover:shadow-card-hover"
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-video bg-bg-overlay overflow-hidden">
        <Image
          src={content.thumbnail}
          alt={content.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
          <PlayCircle
            size={40}
            className="text-white opacity-0 group-hover:opacity-90 transition-opacity duration-300 drop-shadow-lg"
          />
        </div>

        {/* Premium lock overlay */}
        {locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 backdrop-blur-sm bg-bg-base/70 border border-accent-purple/10">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-purple/10 border border-accent-purple/20">
              <Lock size={16} className="text-accent-purple" />
            </div>
            <span className="text-xs font-mono font-semibold text-accent-purple">
              PRO ACCESS
            </span>
            <span className="text-2xs font-mono text-text-muted text-center px-4">
              Upgrade to unlock
            </span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {content.isPremium ? (
            <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded bg-accent-purple/15 text-accent-purple border border-accent-purple/20">
              PRO
            </span>
          ) : (
            <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded bg-accent-green-glow text-accent-green border border-accent-green/20">
              FREE
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2.5 p-4 flex-1">
        {/* Category */}
        <div className="flex items-center gap-1.5 text-2xs text-text-muted font-mono">
          <Tag size={9} />
          <span>{content.category}</span>
        </div>

        {/* Title */}
        <h3
          className={cn(
            "text-sm font-semibold font-display leading-snug line-clamp-2 transition-colors duration-200",
            locked ? "text-text-muted" : "text-text-primary group-hover:text-accent-green"
          )}
        >
          {content.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-text-muted leading-relaxed line-clamp-2 flex-1">
          {content.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border mt-auto">
          <div className="flex items-center gap-1 text-2xs text-text-muted">
            <Clock size={10} />
            <span>{content.readingTime} min read</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {content.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-2xs font-mono px-1.5 py-0.5 rounded bg-bg-overlay text-text-muted border border-border"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
