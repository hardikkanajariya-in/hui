"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-[var(--hui-primary)] text-white hover:brightness-110 focus-visible:ring-[var(--hui-primary)]/40",
  secondary: "bg-[var(--hui-muted)] text-[var(--hui-fg)] hover:bg-[var(--hui-border)] focus-visible:ring-[var(--hui-ring)]",
  outline: "border border-[var(--hui-border)] text-[var(--hui-fg)] hover:bg-[var(--hui-muted)] focus-visible:ring-[var(--hui-ring)]",
  ghost: "text-[var(--hui-fg)] hover:bg-[var(--hui-muted)] focus-visible:ring-[var(--hui-ring)]",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600/40",
} as const;

const sizes = {
  sm: "h-9 px-3 text-sm rounded-lg gap-1.5",
  md: "h-11 px-4 text-sm rounded-lg gap-2",
  lg: "h-12 px-6 text-base rounded-xl gap-2.5",
} as const;

// Spinner component inline
function Spinner({ className }: { className?: string }) {
  return (
    <svg className={cn("animate-spin h-4 w-4", className)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, icon, iconRight, children, ...props }, ref) => {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        whileTap={isDisabled ? undefined : { scale: 0.97 }}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hui-bg)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isDisabled}
        {...(props as HTMLMotionProps<"button">)}
      >
        {loading ? <Spinner /> : icon ? <span className="shrink-0" aria-hidden="true">{icon}</span> : null}
        {children && <span>{children}</span>}
        {iconRight && <span className="shrink-0" aria-hidden="true">{iconRight}</span>}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
