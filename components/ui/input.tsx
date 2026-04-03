"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "h-9 text-sm px-3",
  md: "h-11 text-sm px-4",
  lg: "h-12 text-base px-4",
} as const;

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: keyof typeof sizeClasses;
  variant?: "default" | "filled";
  error?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  onClear?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, size = "md", variant = "default", error, iconLeft, iconRight, onClear, value, ...props }, ref) => {
    const hasValue = value !== undefined && value !== "";

    return (
      <div className="w-full">
        <div className="relative">
          {iconLeft && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--hui-muted-fg)] pointer-events-none" aria-hidden="true">
              {iconLeft}
            </span>
          )}
          <input
            ref={ref}
            value={value}
            className={cn(
              "w-full rounded-lg outline-none transition-all",
              "border focus:ring-2 focus:ring-offset-0",
              variant === "default"
                ? "bg-transparent border-[var(--hui-border)] focus:border-[var(--hui-primary)] focus:ring-[var(--hui-primary)]/20"
                : "bg-[var(--hui-muted)] border-transparent focus:border-[var(--hui-primary)] focus:ring-[var(--hui-primary)]/20",
              error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
              "text-[var(--hui-fg)] placeholder:text-[var(--hui-muted-fg)]",
              sizeClasses[size],
              iconLeft && "pl-10",
              (iconRight || onClear) && "pr-10",
              className
            )}
            aria-invalid={error ? "true" : undefined}
            {...props}
          />
          {onClear && hasValue && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[24px] min-h-[24px] flex items-center justify-center text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)] transition-colors"
              aria-label="Clear input"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          )}
          {iconRight && !onClear && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--hui-muted-fg)] pointer-events-none" aria-hidden="true">
              {iconRight}
            </span>
          )}
        </div>
        {error && (
          <p className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
