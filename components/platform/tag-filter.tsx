"use client";

import { cn } from "@/lib/utils";

interface TagFilterProps {
  tags: string[];
  activeTags: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
  className?: string;
}

export function TagFilter({ tags, activeTags, onToggle, onClear, className }: TagFilterProps) {
  if (tags.length === 0) return null;

  return (
    <div className={cn("flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none", className)}>
      {activeTags.length > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="shrink-0 inline-flex items-center min-h-[36px] px-3 rounded-full text-xs font-medium text-red-600 bg-red-600/10 hover:bg-red-600/20 transition-colors cursor-pointer"
        >
          Clear all
        </button>
      )}
      {tags.map((tag) => {
        const isActive = activeTags.includes(tag);
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onToggle(tag)}
            className={cn(
              "shrink-0 inline-flex items-center min-h-[36px] px-3 rounded-full text-xs font-medium transition-colors cursor-pointer",
              isActive
                ? "bg-[var(--hui-primary)] text-white"
                : "bg-[var(--hui-muted)] text-[var(--hui-muted-fg)] hover:bg-[var(--hui-border)] hover:text-[var(--hui-fg)]"
            )}
            aria-pressed={isActive}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
