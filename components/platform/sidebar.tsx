"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/hooks/use-focus-trap";

interface SidebarProps {
  items: { slug: string; title: string }[];
  category: string;
}

function SidebarContent({
  items,
  category,
  search,
  onSearchChange,
  pathname,
}: {
  items: { slug: string; title: string }[];
  category: string;
  search: string;
  onSearchChange: (v: string) => void;
  pathname: string;
}) {
  const filtered = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-4">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label={`Search ${category}`}
          placeholder={`Search ${category}...`}
          className="w-full min-h-[44px] rounded-lg bg-[var(--hui-muted)] text-[var(--hui-fg)] px-4 text-sm border border-transparent focus:border-[var(--hui-ring)] focus:ring-2 focus:ring-[var(--hui-ring)]/20 outline-none transition-colors placeholder:text-[var(--hui-muted-fg)]"
        />
      </div>
      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        {filtered.map((item) => {
          const href = `/${category}/${item.slug}`;
          const isActive = pathname === href;
          return (
            <Link
              key={item.slug}
              href={href}
              className={cn(
                "flex items-center min-h-[44px] py-3 px-4 text-sm rounded-md transition-colors",
                isActive
                  ? "bg-[var(--hui-primary)]/10 text-[var(--hui-primary)] font-medium border-l-2 border-[var(--hui-primary)]"
                  : "text-[var(--hui-fg)] hover:bg-[var(--hui-muted)]"
              )}
            >
              {item.title}
            </Link>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-sm text-[var(--hui-muted-fg)] px-4 py-3">
            No items found.
          </p>
        )}
      </nav>
    </div>
  );
}

export function Sidebar({ items, category }: SidebarProps) {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const trapRef = useFocusTrap(drawerOpen);

  // Close on Escape key
  useEffect(() => {
    if (!drawerOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  // Auto-close drawer on navigation
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] overflow-y-auto border-r border-[var(--hui-border)] bg-[var(--hui-bg)] z-30">
        <SidebarContent
          items={items}
          category={category}
          search={search}
          onSearchChange={setSearch}
          pathname={pathname}
        />
      </aside>

      {/* Mobile floating button */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 min-w-[48px] min-h-[48px] flex items-center justify-center gap-2 bg-[var(--hui-primary)] text-white rounded-full shadow-lg active:scale-95 transition-transform"
        aria-label="Open menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
        <span className="text-sm font-medium pr-1">Menu</span>
      </button>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 z-50 bg-black/50"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              ref={trapRef}
              role="dialog"
              aria-modal="true"
              aria-label="Sidebar navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="lg:hidden fixed top-0 left-0 z-50 w-72 h-full bg-[var(--hui-bg)] shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-[var(--hui-border)]">
                <span className="text-lg font-semibold text-[var(--hui-fg)] capitalize">
                  {category}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[var(--hui-muted)] transition-colors"
                  aria-label="Close menu"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>
              </div>
              <SidebarContent
                items={items}
                category={category}
                search={search}
                onSearchChange={setSearch}
                pathname={pathname}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
