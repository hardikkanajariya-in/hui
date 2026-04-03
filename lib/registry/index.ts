import type { RegistryItem, ItemCategory } from "./types";

export const registryItems: RegistryItem[] = [
  // Components
  {
    slug: "button",
    title: "Button",
    description:
      "Versatile button component with multiple styles, sizes, and interactive states.",
    tags: ["form", "interactive"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "component",
  },
  {
    slug: "card",
    title: "Card",
    description:
      "Flexible card container for grouping related content and actions.",
    tags: ["layout", "container"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "component",
  },
  {
    slug: "badge",
    title: "Badge",
    description:
      "Compact label for status indicators, counts, and categorical tags.",
    tags: ["display", "label"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "component",
  },

  // Sections
  {
    slug: "hero-section",
    title: "Hero Section",
    description:
      "Eye-catching hero section with headline, subtext, and call-to-action buttons.",
    tags: ["landing", "marketing"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "section",
  },
  {
    slug: "pricing-section",
    title: "Pricing Section",
    description:
      "Pricing tier comparison section with feature lists and plan selection.",
    tags: ["pricing", "saas"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "section",
  },

  // Pages
  {
    slug: "landing-page",
    title: "Landing Page",
    description:
      "Complete marketing landing page with hero, features, testimonials, and footer.",
    tags: ["marketing", "landing"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "page",
  },
  {
    slug: "dashboard",
    title: "Dashboard",
    description:
      "Admin dashboard with analytics charts, data tables, and summary cards.",
    tags: ["admin", "analytics"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "page",
  },

  // Templates
  {
    slug: "saas-website",
    title: "SaaS Website",
    description:
      "Multi-page SaaS website template with home, pricing, and about pages.",
    tags: ["saas", "multi-page"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "template",
    pages: ["/", "/pricing", "/about"],
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    description:
      "Personal portfolio template to showcase projects, skills, and contact info.",
    tags: ["personal", "showcase"],
    thumbnail: "/thumbnails/placeholder.svg",
    category: "template",
  },
];

export function getItemsByCategory(category: ItemCategory): RegistryItem[] {
  return registryItems.filter((item) => item.category === category);
}

export function getItemBySlug(slug: string): RegistryItem | undefined {
  return registryItems.find((item) => item.slug === slug);
}

export function getCategoryCounts(): Record<ItemCategory, number> {
  return {
    component: getItemsByCategory("component").length,
    section: getItemsByCategory("section").length,
    page: getItemsByCategory("page").length,
    template: getItemsByCategory("template").length,
  };
}

export function getAllTags(category?: ItemCategory): string[] {
  const items = category ? getItemsByCategory(category) : registryItems;
  const tagSet = new Set(items.flatMap((item) => item.tags));
  return Array.from(tagSet).sort();
}

export type { RegistryItem, ItemCategory, Variant } from "./types";
