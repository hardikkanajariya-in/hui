"use client";

import { cn } from "@/lib/utils";

export interface SkeletonProps {
  className?: string;
  variant?: "rectangular" | "circular" | "text";
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export function Skeleton({ className, variant = "rectangular", width, height, lines = 1 }: SkeletonProps) {
  const baseClass = "animate-pulse bg-[var(--hui-muted)]";

  if (variant === "circular") {
    return (
      <div
        className={cn(baseClass, "rounded-full", className)}
        style={{ width: width || 40, height: height || width || 40 }}
        role="status"
        aria-label="Loading"
      />
    );
  }

  if (variant === "text") {
    return (
      <div className={cn("space-y-2", className)} role="status" aria-label="Loading">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(baseClass, "h-4 rounded-md", i === lines - 1 && lines > 1 && "w-3/4")}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseClass, "rounded-lg", className)}
      style={{ width, height }}
      role="status"
      aria-label="Loading"
    />
  );
}
