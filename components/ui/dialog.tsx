"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/hooks/use-focus-trap";

interface DialogContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext() {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("Dialog components must be used within <Dialog>");
  return ctx;
}

// --- Dialog Root ---
interface DialogProps {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Dialog({ children, open: controlledOpen, onOpenChange }: DialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;

  const setOpen = useCallback(
    (value: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(value);
      onOpenChange?.(value);
    },
    [controlledOpen, onOpenChange]
  );

  return (
    <DialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

// --- DialogTrigger ---
interface DialogTriggerProps {
  children: ReactNode;
  className?: string;
  asChild?: boolean;
}

export function DialogTrigger({ children, className }: DialogTriggerProps) {
  const { setOpen } = useDialogContext();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={className}
    >
      {children}
    </button>
  );
}

// --- DialogContent ---
const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]",
} as const;

interface DialogContentProps {
  children: ReactNode;
  className?: string;
  size?: keyof typeof sizeClasses;
  title?: string;
  description?: string;
}

export function DialogContent({
  children,
  className,
  size = "md",
  title,
  description,
}: DialogContentProps) {
  const { open, setOpen } = useDialogContext();
  const trapRef = useFocusTrap(open);

  // Scroll lock
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = original; };
    }
  }, [open]);

  // Escape key
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={trapRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? "dialog-title" : undefined}
            aria-describedby={description ? "dialog-description" : undefined}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={cn(
              "relative z-10 w-full rounded-2xl bg-[var(--hui-card)] border border-[var(--hui-border)] shadow-xl overflow-hidden",
              sizeClasses[size],
              className
            )}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)] hover:bg-[var(--hui-muted)] transition-colors z-10"
              aria-label="Close dialog"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>

            <div className="p-6">
              {title && (
                <h2 id="dialog-title" className="text-lg font-semibold text-[var(--hui-fg)] pr-8">
                  {title}
                </h2>
              )}
              {description && (
                <p id="dialog-description" className="text-sm text-[var(--hui-muted-fg)] mt-1">
                  {description}
                </p>
              )}
              <div className={cn((title || description) && "mt-4")}>
                {children}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// --- DialogClose ---
interface DialogCloseProps {
  children: ReactNode;
  className?: string;
}

export function DialogClose({ children, className }: DialogCloseProps) {
  const { setOpen } = useDialogContext();
  return (
    <button
      type="button"
      onClick={() => setOpen(false)}
      className={className}
    >
      {children}
    </button>
  );
}
