"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ContentCard } from "./content-card";
import { AcademyFiltersBar, type AcademyFilters } from "./academy-filters";
import type { ContentMeta } from "@/types/content";

interface ContentGridProps {
  items: ContentMeta[];
  hasAccess?: boolean;
}

const DEFAULT_FILTERS: AcademyFilters = {
  category: "All",
  access: "all",
  sort: "newest",
};

export function ContentGrid({ items, hasAccess = false }: ContentGridProps) {
  const [filters, setFilters] = useState<AcademyFilters>(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    let result = [...items];

    if (filters.category !== "All") {
      result = result.filter((i) => i.category === filters.category);
    }

    if (filters.access === "free") {
      result = result.filter((i) => !i.isPremium);
    } else if (filters.access === "premium") {
      result = result.filter((i) => i.isPremium);
    }

    if (filters.sort === "oldest") {
      result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }

    return result;
  }, [items, filters]);

  return (
    <div className="flex flex-col gap-6">
      <AcademyFiltersBar filters={filters} onChange={setFilters} total={filtered.length} />

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 gap-3"
        >
          <span className="text-3xl">📭</span>
          <p className="text-sm text-text-muted">No content matches these filters.</p>
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="text-xs text-accent-green hover:underline"
          >
            Reset filters
          </button>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
              >
                <ContentCard content={item} hasAccess={hasAccess} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
