import { notFound } from "next/navigation";
import Link from "next/link";
import { getItemBySlug } from "@/lib/registry";
import { VariantSwitcher } from "@/components/platform/variant-switcher";
import { DocsPanel } from "@/components/platform/docs-panel";
import { highlightCode } from "@/lib/shiki";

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

export default async function SectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item || item.category !== "section") {
    notFound();
  }

  // Pre-render syntax highlighting for all variants
  const highlightedCode: Record<string, string> = {};
  if (item.variants) {
    for (const v of item.variants) {
      highlightedCode[v.name] = await highlightCode(v.code, "tsx");
    }
  }

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-[var(--hui-muted-fg)] mb-6">
        <Link
          href="/sections"
          className="hover:text-[var(--hui-fg)] transition-colors"
        >
          Sections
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

      {/* Preview & Code — sections are wider */}
      {item.variants && item.variants.length > 0 ? (
        <VariantSwitcher
          variants={item.variants}
          slug={item.slug}
          highlightedCode={highlightedCode}
        />
      ) : (
        <div className="text-center py-16 rounded-xl border border-[var(--hui-border)] text-[var(--hui-muted-fg)]">
          <p className="text-lg">No preview available yet.</p>
          <p className="text-sm mt-1">Variants will be added soon.</p>
        </div>
      )}

      {/* Docs */}
      <DocsPanel
        componentName={item.title}
        slug={item.slug}
        propSchema={item.propSchema}
        className="mt-8"
      />

      {/* Back link */}
      <div className="mt-8">
        <Link
          href="/sections"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--hui-primary)] hover:underline"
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
          Back to Sections
        </Link>
      </div>
    </div>
  );
}
