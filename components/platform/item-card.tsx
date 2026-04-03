import type { RegistryItem } from "@/lib/registry/types";
import Link from "next/link";
import Image from "next/image";

const categoryColors: Record<string, string> = {
  component: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  section: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  page: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  template: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

const categoryRoutes: Record<string, string> = {
  component: "/components",
  section: "/sections",
  page: "/pages",
  template: "/templates",
};

export function ItemCard({ item }: { item: RegistryItem }) {
  const href = `${categoryRoutes[item.category]}/${item.slug}`;
  const colorClass = categoryColors[item.category] ?? "bg-[var(--hui-muted)] text-[var(--hui-muted-fg)]";

  return (
    <Link
      href={href}
      className="group block rounded-xl overflow-hidden border border-[var(--hui-border)] bg-[var(--hui-card)] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] bg-[var(--hui-muted)] overflow-hidden">
        {item.thumbnail && (
          <Image
            src={item.thumbnail}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        )}
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5">
        <span
          className={`inline-block text-xs font-medium rounded-full px-2.5 py-0.5 ${colorClass}`}
        >
          {item.category}
        </span>
        <h3 className="text-lg font-semibold text-[var(--hui-card-fg)] mt-2">
          {item.title}
        </h3>
        <p className="text-sm text-[var(--hui-muted-fg)] mt-1 line-clamp-2">
          {item.description}
        </p>
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs rounded-md bg-[var(--hui-muted)] text-[var(--hui-muted-fg)] px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
