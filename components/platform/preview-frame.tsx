"use client";

interface PreviewFrameProps {
  children: React.ReactNode;
  title?: string;
}

export function PreviewFrame({ children, title }: PreviewFrameProps) {
  return (
    <div className="rounded-xl border border-[var(--hui-border)] overflow-hidden bg-[var(--hui-bg)]">
      {title && (
        <div className="px-4 py-2 border-b border-[var(--hui-border)] flex justify-between items-center bg-[var(--hui-muted)]/50">
          <span className="text-sm font-medium text-[var(--hui-fg)]">
            {title}
          </span>
        </div>
      )}
      <div className="p-6 sm:p-8 min-h-[200px] flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
