"use client";

import { useState } from "react";
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/tabs";
import { CodePanel } from "@/components/platform/code-panel";
import { copyToClipboard } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { PropDef } from "@/lib/registry/types";

interface DocsPanelProps {
  componentName: string;
  slug: string;
  propSchema?: PropDef[];
  className?: string;
}

function toPascalCase(value: string) {
  return value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function DocsPanel({ componentName, slug, propSchema, className }: DocsPanelProps) {
  const exportName = toPascalCase(slug || componentName);

  return (
    <div className={cn("rounded-xl border border-[var(--hui-border)] overflow-hidden", className)}>
      <Tabs defaultValue="usage" variant="underline">
        <TabList className="px-5 bg-[var(--hui-muted)]/30">
          <Tab value="usage">Usage</Tab>
          <Tab value="install">Installation</Tab>
          {propSchema && propSchema.length > 0 && <Tab value="api">API</Tab>}
        </TabList>

        <TabPanel value="usage" className="p-5 space-y-4">
          <p className="text-sm text-[var(--hui-muted-fg)]">Import and use the component:</p>
          <CodePanel
            code={`import { ${exportName} } from "hui";\n\nexport default function Example() {\n  return <${exportName} />;\n}`}
            language="tsx"
            filename="example.tsx"
          />
        </TabPanel>

        <TabPanel value="install" className="p-5 space-y-4">
          <p className="text-sm text-[var(--hui-muted-fg)]">Install HUI via your preferred package manager:</p>
          <div className="space-y-3">
            <InstallCommand label="npm" command="npm install hui" />
            <InstallCommand label="pnpm" command="pnpm add hui" />
            <InstallCommand label="yarn" command="yarn add hui" />
          </div>
        </TabPanel>

        {propSchema && propSchema.length > 0 && (
          <TabPanel value="api" className="p-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--hui-border)]">
                    <th className="text-left py-3 px-3 font-semibold text-[var(--hui-fg)]">Prop</th>
                    <th className="text-left py-3 px-3 font-semibold text-[var(--hui-fg)]">Type</th>
                    <th className="text-left py-3 px-3 font-semibold text-[var(--hui-fg)]">Default</th>
                    <th className="text-left py-3 px-3 font-semibold text-[var(--hui-fg)] hidden sm:table-cell">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {propSchema.map((prop) => (
                    <tr key={prop.name} className="border-b border-[var(--hui-border)] last:border-0">
                      <td className="py-3 px-3">
                        <code className="text-xs font-mono bg-[var(--hui-muted)] rounded px-1.5 py-0.5 text-[var(--hui-primary)]">
                          {prop.name}
                        </code>
                      </td>
                      <td className="py-3 px-3 text-[var(--hui-muted-fg)]">
                        {prop.type === "enum" && prop.options
                          ? prop.options.map((o) => `"${o}"`).join(" | ")
                          : prop.type}
                      </td>
                      <td className="py-3 px-3">
                        <code className="text-xs font-mono text-[var(--hui-muted-fg)]">
                          {JSON.stringify(prop.default)}
                        </code>
                      </td>
                      <td className="py-3 px-3 text-[var(--hui-muted-fg)] hidden sm:table-cell">
                        {prop.description || prop.label || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabPanel>
        )}
      </Tabs>
    </div>
  );
}

function InstallCommand({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(command);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-lg bg-[#1e1e2e] px-4 py-3">
      <span className="text-xs font-mono text-white/40 uppercase w-10 shrink-0">{label}</span>
      <code className="flex-1 text-sm font-mono text-[#cdd6f4]">{command}</code>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center rounded text-white/50 hover:text-white/90 transition-colors cursor-pointer"
        aria-label={`Copy ${label} command`}
      >
        {copied ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
        )}
      </button>
    </div>
  );
}
