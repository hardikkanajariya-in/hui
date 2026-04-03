"use client";

import { useState, useMemo } from "react";
import { SearchBar } from "@/components/platform/search-bar";
import { TagFilter } from "@/components/platform/tag-filter";
import { ItemCard } from "@/components/platform/item-card";
import type { RegistryItem } from "@/lib/registry/types";

interface BrowseGridProps {
  items: RegistryItem[];
  allTags: string[];
  columns?: 2 | 3;
}

export function BrowseGrid({ items, allTags, columns = 3 }: BrowseGridProps) {
  const [search, setSearch] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        search === "" ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchesTags =
        activeTags.length === 0 ||
        activeTags.some((tag) => item.tags.includes(tag));
      return matchesSearch && matchesTags;
    });
  }, [items, search, activeTags]);

  const handleToggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div>
      <div className="space-y-4 mb-8">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by name or description..."
        />
        <TagFilter
          tags={allTags}
          activeTags={activeTags}
          onToggle={handleToggleTag}
          onClear={() => setActiveTags([])}
        />
      </div>

      {/* Result count */}
      {(search || activeTags.length > 0) && (
        <p className="text-sm text-[var(--hui-muted-fg)] mb-4">
          Showing {filtered.length} of {items.length} items
        </p>
      )}

      {filtered.length > 0 ? (
        <div
          className={
            columns === 3
              ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              : "grid grid-cols-1 md:grid-cols-2 gap-6"
          }
        >
          {filtered.map((item) => (
            <ItemCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 rounded-xl border border-dashed border-[var(--hui-border)] text-[var(--hui-muted-fg)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 opacity-50" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <p className="text-lg font-medium">No results found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
