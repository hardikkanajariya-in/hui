import { notFound } from "next/navigation";
import Link from "next/link";
import { getItemBySlug } from "@/lib/registry";
import { ViewportPreview } from "@/components/platform/viewport-preview";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) return { title: "Not Found" };
  return { title: `${item.title} — HUI`, description: item.description };
}

export default async function PageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item || item.category !== "page") {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-[var(--hui-muted-fg)] mb-6">
        <Link
          href="/pages"
          className="hover:text-[var(--hui-fg)] transition-colors"
        >
          Pages
        </Link>
        <span>/</span>
        <span className="text-[var(--hui-fg)]">{item.title}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--hui-fg)]">
          {item.title}
        </h1>
        <p className="text-[var(--hui-muted-fg)] mt-2">{item.description}</p>
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-[var(--hui-primary)]/10 text-[var(--hui-primary)] text-xs font-medium px-2.5 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Preview area */}
      <ViewportPreview slug={item.slug} title={item.title} />

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href={`/preview/${item.slug}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--hui-primary)] text-white px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity min-h-[44px]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 3h6v6" />
            <path d="M10 14 21 3" />
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          </svg>
          View Full Page
        </Link>
        <Link
          href="/pages"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--hui-primary)] hover:underline min-h-[44px]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Pages
        </Link>
      </div>
    </div>
  );
}
