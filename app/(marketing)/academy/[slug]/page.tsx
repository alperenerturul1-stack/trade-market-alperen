import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Lock, Tag, Calendar } from "lucide-react";
import { getContentBySlug, getContentList } from "@/lib/mdx";
import { MdxRenderer } from "@/features/academy/mdx-renderer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getContentList("education").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = getContentBySlug("education", slug);
  if (!content) return {};
  return {
    title:       content.meta.title,
    description: content.meta.description,
  };
}

export default async function AcademySlugPage({ params }: Props) {
  const { slug } = await params;
  const content = getContentBySlug("education", slug);
  if (!content) notFound();

  const { meta, source } = content;

  // In production: check session + subscription for premium gating
  const hasAccess = !meta.isPremium; // TODO: replace with real auth check

  return (
    <div className="min-h-screen bg-bg-base">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Back */}
        <Link
          href="/academy"
          className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors mb-8"
        >
          <ArrowLeft size={12} />
          Back to Academy
        </Link>

        {/* Header */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {meta.isPremium ? (
              <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded bg-accent-purple/15 text-accent-purple border border-accent-purple/20">
                PRO
              </span>
            ) : (
              <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded bg-accent-green-glow text-accent-green border border-accent-green/20">
                FREE
              </span>
            )}
            <div className="flex items-center gap-1 text-2xs text-text-muted font-mono">
              <Tag size={9} />
              {meta.category}
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-text-primary leading-tight tracking-tight">
            {meta.title}
          </h1>

          <p className="text-sm text-text-secondary leading-relaxed">{meta.description}</p>

          <div className="flex flex-wrap items-center gap-4 text-2xs text-text-muted font-mono pt-1 border-t border-border">
            <div className="flex items-center gap-1">
              <Clock size={10} />
              {meta.readingTime} min read
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={10} />
              {new Date(meta.createdAt).toLocaleDateString("en-US", {
                month: "long", day: "numeric", year: "numeric",
              })}
            </div>
            <div className="flex flex-wrap gap-1 ml-auto">
              {meta.tags.map((tag) => (
                <span key={tag} className="px-1.5 py-0.5 rounded bg-bg-overlay border border-border">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Premium gate */}
        {!hasAccess ? (
          <div className="relative rounded-xl border border-accent-purple/20 bg-bg-elevated overflow-hidden">
            {/* Blurred preview */}
            <div className="select-none pointer-events-none blur-sm opacity-40 p-8 text-sm text-text-secondary leading-7">
              {source.slice(0, 600)}…
            </div>

            {/* Lock overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bg-base/80 backdrop-blur-sm">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent-purple/10 border border-accent-purple/20">
                <Lock size={20} className="text-accent-purple" />
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <p className="text-sm font-semibold text-text-primary">Pro content</p>
                <p className="text-xs text-text-muted max-w-xs">
                  This lesson is included in the Pro and Lifetime plans.
                </p>
              </div>
              <Link
                href="/pricing"
                className="px-5 py-2.5 rounded-lg bg-accent-green text-bg-base text-sm font-semibold hover:bg-accent-green-dim transition-colors"
              >
                Unlock with Pro →
              </Link>
            </div>
          </div>
        ) : (
          <article className="border border-border rounded-xl bg-bg-elevated/30 p-6 sm:p-8">
            <MdxRenderer source={source} />
          </article>
        )}

      </div>
    </div>
  );
}
