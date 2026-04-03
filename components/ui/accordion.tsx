"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

// --- Accordion Context ---
interface AccordionContextValue {
  openItems: string[];
  toggle: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext() {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error("Accordion components must be used within <Accordion>");
  return ctx;
}

// --- Accordion Root ---
interface AccordionProps {
  children: ReactNode;
  type?: "single" | "multiple";
  defaultValue?: string[];
  className?: string;
}

export function Accordion({ children, type = "single", defaultValue = [], className }: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultValue);

  const toggle = useCallback(
    (value: string) => {
      setOpenItems((prev) => {
        if (prev.includes(value)) {
          return prev.filter((v) => v !== value);
        }
        return type === "single" ? [value] : [...prev, value];
      });
    },
    [type]
  );

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className={cn("divide-y divide-[var(--hui-border)]", className)}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

// --- AccordionItem ---
interface AccordionItemProps {
  value: string;
  children: ReactNode;
  className?: string;
}

const ItemContext = createContext<string>("");

export function AccordionItem({ value, children, className }: AccordionItemProps) {
  return (
    <ItemContext.Provider value={value}>
      <div className={className}>{children}</div>
    </ItemContext.Provider>
  );
}

// --- AccordionTrigger ---
interface AccordionTriggerProps {
  children: ReactNode;
  className?: string;
}

export function AccordionTrigger({ children, className }: AccordionTriggerProps) {
  const { openItems, toggle } = useAccordionContext();
  const value = useContext(ItemContext);
  const isOpen = openItems.includes(value);

  return (
    <button
      type="button"
      onClick={() => toggle(value)}
      aria-expanded={isOpen}
      className={cn(
        "flex w-full items-center justify-between min-h-[48px] py-4 text-sm font-medium text-[var(--hui-fg)] hover:text-[var(--hui-primary)] transition-colors cursor-pointer text-left",
        className
      )}
    >
      <span className="flex-1">{children}</span>
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0 ml-2 text-[var(--hui-muted-fg)]"
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </motion.svg>
    </button>
  );
}

// --- AccordionContent ---
interface AccordionContentProps {
  children: ReactNode;
  className?: string;
}

export function AccordionContent({ children, className }: AccordionContentProps) {
  const { openItems } = useAccordionContext();
  const value = useContext(ItemContext);
  const isOpen = openItems.includes(value);

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className={cn("pb-4 text-sm text-[var(--hui-muted-fg)] leading-relaxed", className)}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
