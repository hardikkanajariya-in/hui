"use client";

import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/tabs";
import { CodePanel } from "@/components/platform/code-panel";
import { PreviewFrame } from "@/components/platform/preview-frame";
import type { Variant } from "@/lib/registry/types";

interface VariantSwitcherProps {
  variants: Variant[];
  slug: string;
  highlightedCode?: Record<string, string>; // variant name → highlighted HTML
}

export function VariantSwitcher({ variants, slug, highlightedCode }: VariantSwitcherProps) {
  if (variants.length === 0) return null;

  const defaultVariant = variants[0].name;

  return (
    <Tabs defaultValue={defaultVariant} variant="pills" className="space-y-6">
      {variants.length > 1 && (
        <TabList className="flex-wrap">
          {variants.map((v) => (
            <Tab key={v.name} value={v.name}>
              {v.label}
            </Tab>
          ))}
        </TabList>
      )}

      {variants.map((v) => {
        const Component = v.component;
        return (
          <TabPanel key={v.name} value={v.name} className="space-y-6">
            {v.description && (
              <p className="text-sm text-[var(--hui-muted-fg)]">{v.description}</p>
            )}

            <PreviewFrame title={v.label}>
              <Component />
            </PreviewFrame>

            <CodePanel
              code={v.code}
              language="tsx"
              filename={`${slug}.tsx`}
              highlightedHtml={highlightedCode?.[v.name]}
            />
          </TabPanel>
        );
      })}
    </Tabs>
  );
}
