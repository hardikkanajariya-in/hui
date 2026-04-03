import type { ComponentType } from "react";

export type ItemCategory = "component" | "section" | "page" | "template";

export interface Variant {
  name: string;
  label: string;
  description?: string;
  component: ComponentType<Record<string, unknown>>;
  code: string;
}

export interface PropDef {
  name: string;
  type: "string" | "boolean" | "enum" | "number";
  default: string | boolean | number;
  options?: string[];
  label?: string;
  description?: string;
}

export interface RegistryItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  category: ItemCategory;
  variants?: Variant[];
  /** Sub-routes for multi-page templates (e.g., ["/", "/pricing", "/about"]) */
  pages?: string[];
  /** Schema for playground prop editing */
  propSchema?: PropDef[];
}
