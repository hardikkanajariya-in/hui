"use client";

import { cn } from "@/lib/utils";

interface DividerProps {
  orientation?: "horizontal" | "vertical";
  label?: string;
  className?: string;
}

export function Divider({ orientation = "horizontal", label, className }: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn("inline-block w-px self-stretch bg-[var(--hui-border)]", className)}
      />
    );
  }

  if (label) {
    return (
      <div role="separator" className={cn("flex items-center gap-3", className)}>
        <div className="flex-1 h-px bg-[var(--hui-border)]" />
        <span className="text-xs font-medium text-[var(--hui-muted-fg)] uppercase tracking-wider">{label}</span>
        <div className="flex-1 h-px bg-[var(--hui-border)]" />
      </div>
    );
  }

  return (
    <hr
      role="separator"
      className={cn("border-0 h-px bg-[var(--hui-border)]", className)}
    />
  );
}
