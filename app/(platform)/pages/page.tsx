import { getItemsByCategory, getAllTags } from "@/lib/registry";
import { BrowseGrid } from "@/components/platform/browse-grid";

export default function PagesPage() {
  const items = getItemsByCategory("page");
  const tags = getAllTags("page");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-[var(--hui-fg)]">Pages</h1>
        <span className="inline-flex items-center rounded-full bg-[var(--hui-primary)]/10 text-[var(--hui-primary)] text-sm font-medium px-3 py-0.5">
          {items.length}
        </span>
      </div>
      <p className="text-[var(--hui-muted-fg)] mb-8">
        Complete page designs ready to use
      </p>

      <BrowseGrid items={items} allTags={tags} columns={2} />
    </div>
  );
}
