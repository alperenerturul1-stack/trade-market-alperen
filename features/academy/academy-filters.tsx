"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AcademyFilters {
  category: string;
  access: "all" | "free" | "premium";
  sort: "newest" | "oldest";
}

const CATEGORIES = ["All", "Smart Money Concepts", "Strategy", "Risk Management", "Psychology", "Tools"];
const ACCESS_OPTIONS = [
  { id: "all",     label: "All Content" },
  { id: "free",    label: "Free" },
  { id: "premium", label: "Premium" },
] as const;

interface AcademyFiltersBarProps {
  filters: AcademyFilters;
  onChange: (f: AcademyFilters) => void;
  total: number;
}

export function AcademyFiltersBar({ filters, onChange, total }: AcademyFiltersBarProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = filters.category === cat;
          return (
            <button
              key={cat}
              onClick={() => onChange({ ...filters, category: cat })}
              className={cn(
                "relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200",
                active
                  ? "text-bg-base"
                  : "text-text-secondary hover:text-text-primary border border-border hover:border-border-strong bg-bg-elevated"
              )}
            >
              {active && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-lg bg-accent-green"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Access + sort row */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex gap-1 p-1 rounded-lg bg-bg-elevated border border-border">
          {ACCESS_OPTIONS.map((opt) => {
            const active = filters.access === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => onChange({ ...filters, access: opt.id })}
                className={cn(
                  "relative px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150",
                  active ? "text-text-primary" : "text-text-muted hover:text-text-secondary"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="access-pill"
                    className="absolute inset-0 rounded-md bg-bg-overlay border border-border-strong"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-text-muted font-mono">{total} lessons</span>
          <select
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value as AcademyFilters["sort"] })}
            className="text-xs text-text-secondary bg-bg-elevated border border-border rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-border-strong cursor-pointer"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>
    </div>
  );
}
