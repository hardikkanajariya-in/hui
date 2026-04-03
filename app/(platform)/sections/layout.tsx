import { Sidebar } from "@/components/platform/sidebar";
import { getItemsByCategory } from "@/lib/registry";

export default function SectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const items = getItemsByCategory("section");
  const sidebarItems = items.map((item) => ({
    slug: item.slug,
    title: item.title,
  }));

  return (
    <div className="flex">
      <Sidebar items={sidebarItems} category="sections" />
      <div className="flex-1 min-w-0 p-6 sm:p-8 lg:pl-72">{children}</div>
    </div>
  );
}
