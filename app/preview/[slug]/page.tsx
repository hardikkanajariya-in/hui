import { notFound } from "next/navigation";
import { getItemBySlug } from "@/lib/registry";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) return { title: "Not Found" };
  return { title: `${item.title} Preview — HUI` };
}

export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item) notFound();

  if (item.variants && item.variants.length > 0) {
    const Component = item.variants[0].component;
    return <Component />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--hui-bg)] text-[var(--hui-fg)]">
      <div className="text-center px-4">
        <h1 className="text-2xl font-bold">{item.title}</h1>
        <p className="text-[var(--hui-muted-fg)] mt-2">Preview coming soon</p>
        <a href="/" className="mt-4 inline-block text-[var(--hui-primary)] hover:underline">← Back to HUI</a>
      </div>
    </div>
  );
}
