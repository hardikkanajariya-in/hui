"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DropdownContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Dropdown components must be used within <Dropdown>");
  return ctx;
}

// --- Dropdown Root ---
interface DropdownProps {
  children: ReactNode;
}

export function Dropdown({ children }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  return (
    <DropdownContext.Provider value={{ open, setOpen, activeIndex, setActiveIndex }}>
      <div className="relative inline-block">{children}</div>
    </DropdownContext.Provider>
  );
}

// --- DropdownTrigger ---
interface DropdownTriggerProps {
  children: ReactNode;
  className?: string;
}

export function DropdownTrigger({ children, className }: DropdownTriggerProps) {
  const { open, setOpen } = useDropdownContext();

  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      aria-haspopup="listbox"
      className={cn(
        "inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg transition-colors",
        className
      )}
    >
      {children}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        animate={{ rotate: open ? 180 : 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </motion.svg>
    </button>
  );
}

// --- DropdownMenu ---
interface DropdownMenuProps {
  children: ReactNode;
  className?: string;
  align?: "left" | "right";
}

export function DropdownMenu({ children, className, align = "left" }: DropdownMenuProps) {
  const { open, setOpen, setActiveIndex } = useDropdownContext();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.closest(".relative")?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, setOpen]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]');
    if (!items) return;
    const count = items.length;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (Array.from(items).findIndex((el) => el === document.activeElement) + 1) % count;
      items[next].focus();
      setActiveIndex(next);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const idx = Array.from(items).findIndex((el) => el === document.activeElement);
      const prev = (idx - 1 + count) % count;
      items[prev].focus();
      setActiveIndex(prev);
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0].focus();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      items[count - 1].focus();
      setActiveIndex(count - 1);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={menuRef}
          role="listbox"
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, scale: 0.95, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -4 }}
          transition={{ duration: 0.15 }}
          className={cn(
            "absolute z-50 mt-1 min-w-[180px] rounded-xl border border-[var(--hui-border)] bg-[var(--hui-card)] shadow-lg overflow-hidden py-1",
            align === "right" ? "right-0" : "left-0",
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// --- DropdownItem ---
interface DropdownItemProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: ReactNode;
}

export function DropdownItem({ children, className, onClick, disabled, icon }: DropdownItemProps) {
  const { setOpen } = useDropdownContext();

  return (
    <button
      role="option"
      type="button"
      disabled={disabled}
      onClick={() => {
        onClick?.();
        setOpen(false);
      }}
      className={cn(
        "flex w-full items-center gap-2 min-h-[40px] px-3 text-sm text-[var(--hui-fg)] hover:bg-[var(--hui-muted)] focus:bg-[var(--hui-muted)] transition-colors outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
        className
      )}
      aria-selected={false}
    >
      {icon && <span className="shrink-0 text-[var(--hui-muted-fg)]" aria-hidden="true">{icon}</span>}
      {children}
    </button>
  );
}
