"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// --- Context ---
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
  variant: "underline" | "pills" | "segmented";
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tabs components must be used within <Tabs>");
  return ctx;
}

// --- Tabs Root ---
interface TabsProps {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  variant?: "underline" | "pills" | "segmented";
  children: ReactNode;
  className?: string;
}

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  variant = "underline",
  children,
  className,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const activeTab = value ?? internalValue;

  const setActiveTab = useCallback(
    (id: string) => {
      if (!value) setInternalValue(id);
      onValueChange?.(id);
    },
    [value, onValueChange]
  );

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab, variant }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

// --- TabList ---
interface TabListProps {
  children: ReactNode;
  className?: string;
}

export function TabList({ children, className }: TabListProps) {
  const { variant } = useTabsContext();
  const listRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const tabs = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    if (!tabs) return;
    const tabArray = Array.from(tabs);
    const currentIndex = tabArray.findIndex((t) => t === document.activeElement);
    if (currentIndex === -1) return;

    let nextIndex = currentIndex;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % tabArray.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + tabArray.length) % tabArray.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = tabArray.length - 1;
    }

    if (nextIndex !== currentIndex) {
      tabArray[nextIndex].focus();
      tabArray[nextIndex].click();
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      onKeyDown={handleKeyDown}
      className={cn(
        "flex",
        variant === "underline" && "border-b border-[var(--hui-border)] gap-0",
        variant === "pills" && "gap-1",
        variant === "segmented" && "bg-[var(--hui-muted)] rounded-lg p-1 gap-0",
        className
      )}
    >
      {children}
    </div>
  );
}

// --- Tab ---
interface TabProps {
  value: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

export function Tab({ value, children, className, disabled }: TabProps) {
  const { activeTab, setActiveTab, variant } = useTabsContext();
  const isActive = activeTab === value;

  return (
    <button
      role="tab"
      type="button"
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      onClick={() => setActiveTab(value)}
      className={cn(
        "relative inline-flex items-center justify-center min-h-[44px] text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hui-ring)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
        variant === "underline" && cn(
          "px-4 pb-3 pt-2",
          isActive ? "text-[var(--hui-primary)]" : "text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)]"
        ),
        variant === "pills" && cn(
          "px-4 py-2 rounded-lg",
          isActive ? "text-[var(--hui-primary)]" : "text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)]"
        ),
        variant === "segmented" && cn(
          "flex-1 px-4 py-1.5 rounded-md z-10",
          isActive ? "text-[var(--hui-fg)]" : "text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)]"
        ),
        className
      )}
    >
      {children}
      {/* Animated indicator */}
      {isActive && variant === "underline" && (
        <motion.div
          layoutId="tab-underline"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--hui-primary)]"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      )}
      {isActive && variant === "pills" && (
        <motion.div
          layoutId="tab-pill"
          className="absolute inset-0 bg-[var(--hui-primary)]/10 rounded-lg -z-10"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      )}
      {isActive && variant === "segmented" && (
        <motion.div
          layoutId="tab-segment"
          className="absolute inset-0 bg-[var(--hui-bg)] rounded-md shadow-sm -z-10"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      )}
    </button>
  );
}

// --- TabPanel ---
interface TabPanelProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export function TabPanel({ value, children, className }: TabPanelProps) {
  const { activeTab } = useTabsContext();
  if (activeTab !== value) return null;

  return (
    <div role="tabpanel" tabIndex={0} className={className}>
      {children}
    </div>
  );
}
