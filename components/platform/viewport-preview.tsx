"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const viewports = [
  { name: "mobile", label: "Mobile", width: 375, icon: "M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" },
  { name: "tablet", label: "Tablet", width: 768, icon: "M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
  { name: "desktop", label: "Desktop", width: 0, icon: "M8 21h8m-4-4v4m-8-8h16a2 2 0 002-2V5a2 2 0 00-2-2H4a2 2 0 00-2 2v6a2 2 0 002 2z" },
] as const;

interface ViewportPreviewProps {
  slug: string;
  title?: string;
}

export function ViewportPreview({ slug, title }: ViewportPreviewProps) {
  const [active, setActive] = useState<string>("desktop");
  const activeViewport = viewports.find((v) => v.name === active);
  const iframeWidth = activeViewport?.width || "100%";

  return (
    <div className="rounded-xl border border-[var(--hui-border)] overflow-hidden bg-[var(--hui-bg)]">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--hui-border)] bg-[var(--hui-muted)]/50">
        <span className="text-sm font-medium text-[var(--hui-fg)]">
          {title || "Preview"}
        </span>
        <div className="flex items-center gap-1">
          {viewports.map((vp) => (
            <button
              key={vp.name}
              type="button"
              onClick={() => setActive(vp.name)}
              className={cn(
                "inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg transition-colors",
                active === vp.name
                  ? "text-[var(--hui-primary)] bg-[var(--hui-primary)]/10"
                  : "text-[var(--hui-muted-fg)] hover:text-[var(--hui-fg)] hover:bg-[var(--hui-muted)]"
              )}
              aria-label={vp.label}
              title={vp.label}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={vp.icon} />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Preview area */}
      <div className="flex justify-center bg-[var(--hui-muted)]/30 p-4 sm:p-6 min-h-[400px]">
        <motion.div
          className="bg-[var(--hui-bg)] rounded-lg shadow-lg overflow-hidden border border-[var(--hui-border)]"
          animate={{ width: typeof iframeWidth === "number" ? iframeWidth : "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{ maxWidth: "100%", height: 600 }}
        >
          <iframe
            src={`/preview/${slug}`}
            className="w-full h-full border-0"
            title={`Preview of ${title || slug}`}
          />
        </motion.div>
      </div>
    </div>
  );
}
