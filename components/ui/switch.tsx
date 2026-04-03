"use client";

import { forwardRef, type InputHTMLAttributes, useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const sizeConfig = {
  sm: { track: "w-9 h-5", thumb: "w-3.5 h-3.5", translate: 16 },
  md: { track: "w-11 h-6", thumb: "w-4.5 h-4.5", translate: 20 },
} as const;

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  size?: keyof typeof sizeConfig;
  label?: string;
  labelPosition?: "left" | "right";
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, size = "md", label, labelPosition = "right", checked = false, onCheckedChange, disabled, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const config = sizeConfig[size];

    return (
      <div className={cn("inline-flex items-center gap-2", labelPosition === "left" && "flex-row-reverse", className)}>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-labelledby={label ? `${inputId}-label` : undefined}
          disabled={disabled}
          onClick={() => onCheckedChange?.(!checked)}
          className={cn(
            "relative inline-flex shrink-0 cursor-pointer rounded-full p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hui-primary)]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hui-bg)] disabled:opacity-50 disabled:pointer-events-none",
            config.track,
            checked ? "bg-[var(--hui-primary)]" : "bg-[var(--hui-border)]"
          )}
        >
          <motion.span
            className={cn("block rounded-full bg-white shadow-sm", config.thumb)}
            animate={{ x: checked ? config.translate : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            aria-hidden="true"
          />
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            checked={checked}
            onChange={(e) => onCheckedChange?.(e.target.checked)}
            className="sr-only"
            disabled={disabled}
            {...props}
          />
        </button>
        {label && (
          <label
            id={`${inputId}-label`}
            htmlFor={inputId}
            className={cn(
              "text-sm select-none cursor-pointer",
              disabled ? "text-[var(--hui-muted-fg)] opacity-50" : "text-[var(--hui-fg)]"
            )}
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);
Switch.displayName = "Switch";
