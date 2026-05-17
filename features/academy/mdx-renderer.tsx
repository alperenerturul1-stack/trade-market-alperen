import { MDXRemote } from "next-mdx-remote/rsc";
import { cn } from "@/lib/utils";
import rehypePrettyCode from "rehype-pretty-code";
import type { Options as RehypeCodeOptions } from "rehype-pretty-code";

// Custom MDX components — maps markdown elements to styled versions
const components = {
  h1: (p: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 {...p} className={cn("text-2xl font-display font-semibold text-text-primary mt-8 mb-4 tracking-tight", p.className)} />
  ),
  h2: (p: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 {...p} className={cn("text-xl font-display font-semibold text-text-primary mt-7 mb-3 tracking-tight", p.className)} />
  ),
  h3: (p: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 {...p} className={cn("text-base font-display font-semibold text-text-primary mt-6 mb-2", p.className)} />
  ),
  p: (p: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p {...p} className={cn("text-sm text-text-secondary leading-7 mb-4", p.className)} />
  ),
  ul: (p: React.HTMLAttributes<HTMLUListElement>) => (
    <ul {...p} className={cn("list-none flex flex-col gap-2 mb-4 pl-0", p.className)} />
  ),
  ol: (p: React.HTMLAttributes<HTMLOListElement>) => (
    <ol {...p} className={cn("list-decimal list-inside flex flex-col gap-2 mb-4 text-sm text-text-secondary", p.className)} />
  ),
  li: (p: React.HTMLAttributes<HTMLLIElement>) => (
    <li {...p} className={cn("flex gap-2 text-sm text-text-secondary before:content-['▸'] before:text-accent-green before:shrink-0 before:mt-0.5", p.className)} />
  ),
  blockquote: (p: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...p}
      className={cn(
        "border-l-2 border-accent-green/40 pl-4 my-4 text-sm text-text-muted italic bg-accent-green-glow rounded-r-lg py-3 pr-3",
        p.className
      )}
    />
  ),
  table: (p: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto mb-4 rounded-lg border border-border">
      <table {...p} className={cn("w-full text-sm", p.className)} />
    </div>
  ),
  th: (p: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th {...p} className={cn("px-4 py-2.5 text-left text-xs font-semibold text-text-primary bg-bg-overlay border-b border-border", p.className)} />
  ),
  td: (p: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td {...p} className={cn("px-4 py-2.5 text-xs text-text-secondary border-b border-border last:border-0", p.className)} />
  ),
  hr: () => <hr className="border-border my-6" />,
  a: (p: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...p} className={cn("text-accent-green underline underline-offset-2 hover:text-accent-green-dim transition-colors", p.className)} />
  ),
  strong: (p: React.HTMLAttributes<HTMLElement>) => (
    <strong {...p} className={cn("font-semibold text-text-primary", p.className)} />
  ),
  // code inline — block code handled by rehype-pretty-code
  code: (p: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...p}
      className={cn(
        "font-mono text-xs bg-bg-overlay border border-border px-1.5 py-0.5 rounded text-accent-green",
        p.className
      )}
    />
  ),
};

const rehypeOptions: RehypeCodeOptions = {
  theme: {
    dark:  "github-dark-dimmed",
    light: "github-dark-dimmed",
  },
  keepBackground: false,
  defaultLang: "typescript",
  onVisitLine(node) {
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
};

interface MdxRendererProps {
  source: string;
}

export function MdxRenderer({ source }: MdxRendererProps) {
  return (
    <div className="mdx-content max-w-none">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            rehypePlugins: [[rehypePrettyCode, rehypeOptions]],
          },
        }}
      />
    </div>
  );
}
