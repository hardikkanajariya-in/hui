"use client";

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const variantClasses = {
  solid: {
    default: "bg-[var(--hui-primary)] text-white",
    component: "bg-accent-component text-white",
    section: "bg-accent-section text-white",
    page: "bg-accent-page text-white",
    template: "bg-accent-template text-white",
    success: "bg-emerald-600 text-white",
    warning: "bg-amber-500 text-white",
    danger: "bg-red-600 text-white",
  },
  outline: {
    default: "border border-[var(--hui-primary)] text-[var(--hui-primary)]",
    component: "border border-accent-component text-accent-component",
    section: "border border-accent-section text-accent-section",
    page: "border border-accent-page text-accent-page",
    template: "border border-accent-template text-accent-template",
    success: "border border-emerald-600 text-emerald-600",
    warning: "border border-amber-500 text-amber-500",
    danger: "border border-red-600 text-red-600",
  },
  soft: {
    default: "bg-[var(--hui-primary)]/10 text-[var(--hui-primary)]",
    component: "bg-accent-component/10 text-accent-component",
    section: "bg-accent-section/10 text-accent-section",
    page: "bg-accent-page/10 text-accent-page",
    template: "bg-accent-template/10 text-accent-template",
    success: "bg-emerald-600/10 text-emerald-600",
    warning: "bg-amber-500/10 text-amber-500",
    danger: "bg-red-600/10 text-red-600",
  },
} as const;

const sizeClasses = {
  sm: "text-xs px-2 py-0.5",
  md: "text-xs px-2.5 py-1",
} as const;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "solid" | "outline" | "soft";
  color?: keyof (typeof variantClasses)["solid"];
  size?: keyof typeof sizeClasses;
  dot?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  icon?: ReactNode;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "soft", color = "default", size = "sm", dot, removable, onRemove, icon, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1 rounded-full font-medium whitespace-nowrap",
          variantClasses[variant][color],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
        )}
        {icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}
        {children}
        {removable && (
          <button
            type="button"
            onClick={onRemove}
            className="shrink-0 ml-0.5 -mr-0.5 w-4 h-4 inline-flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            aria-label="Remove"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        )}
      </span>
    );
  }
);
Badge.displayName = "Badge";
