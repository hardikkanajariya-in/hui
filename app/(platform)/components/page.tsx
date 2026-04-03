import { getItemsByCategory, getAllTags } from "@/lib/registry";
import { BrowseGrid } from "@/components/platform/browse-grid";
import { Reveal } from "@/components/platform/reveal";

export default function ComponentsPage() {
  const items = getItemsByCategory("component");
  const tags = getAllTags("component");

  return (
    <div>
      <Reveal variant="fade-up">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-[var(--hui-fg)]">Components</h1>
        <span className="inline-flex items-center rounded-full bg-[var(--hui-primary)]/10 text-[var(--hui-primary)] text-sm font-medium px-3 py-0.5">
          {items.length}
        </span>
      </div>
      <p className="text-[var(--hui-muted-fg)] mb-8">
        Browse our collection of React UI components
      </p>
      </Reveal>

      <Reveal variant="fade-up" delay={0.1}>
      <BrowseGrid items={items} allTags={tags} columns={3} />
      </Reveal>
    </div>
  );
}
