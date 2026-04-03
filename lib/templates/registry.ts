export type TemplateCategory = "page" | "component" | "site";

export type Template = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  category: TemplateCategory;
  pages?: string[];
};

// Add new templates here. Each entry must have a matching route at app/templates/<slug>/page.tsx
export const templates: Template[] = [
  {
    slug: "landing-page-demo",
    title: "Landing Page",
    description:
      "A modern landing page with hero section, features grid, and call-to-action.",
    tags: ["landing", "marketing", "hero"],
    thumbnail: "/thumbnails/landing-page-demo.svg",
    category: "page",
  },
  {
    slug: "saas-site-demo",
    title: "SaaS Website",
    description:
      "Multi-page SaaS website template with home, pricing, and about pages.",
    tags: ["saas", "multi-page", "pricing", "startup"],
    thumbnail: "/thumbnails/saas-site-demo.svg",
    category: "site",
    pages: ["/", "/pricing", "/about"],
  },
  {
    slug: "button-collection",
    title: "Button Collection",
    description:
      "A showcase of button variants — solid, outline, ghost, sizes, states, and icon buttons.",
    tags: ["components", "buttons", "ui-kit"],
    thumbnail: "/thumbnails/button-collection.svg",
    category: "component",
  },
];
