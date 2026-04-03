import { Sidebar } from "@/components/platform/sidebar";
import { getItemsByCategory } from "@/lib/registry";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const items = getItemsByCategory("component");
  const sidebarItems = items.map((item) => ({
    slug: item.slug,
    title: item.title,
  }));

  return (
    <div className="flex">
      <Sidebar items={sidebarItems} category="components" />
      <div className="flex-1 min-w-0 p-6 sm:p-8 lg:pl-72">{children}</div>
    </div>
  );
}
