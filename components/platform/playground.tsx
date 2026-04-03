"use client";

import { useState, useMemo, useCallback, type ComponentType } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { CodePanel } from "@/components/platform/code-panel";
import type { PropDef } from "@/lib/registry/types";

interface PlaygroundProps {
  component: ComponentType<Record<string, unknown>>;
  propSchema: PropDef[];
  componentName: string;
  className?: string;
}

export function Playground({ component: Component, propSchema, componentName, className }: PlaygroundProps) {
  // Initialize props from defaults
  const defaultProps = useMemo(() => {
    const defaults: Record<string, unknown> = {};
    for (const prop of propSchema) {
      defaults[prop.name] = prop.default;
    }
    return defaults;
  }, [propSchema]);

  const [props, setProps] = useState<Record<string, unknown>>(defaultProps);

  const updateProp = useCallback((name: string, value: unknown) => {
    setProps((prev) => ({ ...prev, [name]: value }));
  }, []);

  const resetProps = useCallback(() => {
    setProps(defaultProps);
  }, [defaultProps]);

  // Generate code string from current props
  const generatedCode = useMemo(() => {
    const propEntries = Object.entries(props)
      .filter(([key, value]) => {
        const def = propSchema.find((p) => p.name === key);
        return def && value !== def.default;
      })
      .map(([key, value]) => {
        if (typeof value === "boolean") return value ? key : `${key}={false}`;
        if (typeof value === "number") return `${key}={${value}}`;
        return `${key}="${value}"`;
      });

    const propsStr = propEntries.length > 0 ? " " + propEntries.join(" ") : "";
    return `<${componentName}${propsStr}>Example</${componentName}>`;
  }, [props, propSchema, componentName]);

  const hasChanges = useMemo(() => {
    return propSchema.some((p) => props[p.name] !== p.default);
  }, [props, propSchema]);

  return (
    <div className={cn("rounded-xl border border-[var(--hui-border)] overflow-hidden", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--hui-border)] bg-[var(--hui-muted)]/30">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--hui-primary)]" aria-hidden="true">
            <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
            <line x1="12" y1="22" x2="12" y2="15.5" />
            <polyline points="22 8.5 12 15.5 2 8.5" />
          </svg>
          <span className="text-sm font-medium text-[var(--hui-fg)]">Playground</span>
        </div>
        {hasChanges && (
          <Button variant="ghost" size="sm" onClick={resetProps}>
            Reset
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Preview pane */}
        <div className="flex items-center justify-center p-8 min-h-[200px] border-b lg:border-b-0 lg:border-r border-[var(--hui-border)] bg-[var(--hui-bg)]">
          <motion.div
            key={JSON.stringify(props)}
            initial={{ opacity: 0.5, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
          >
            <Component {...props} />
          </motion.div>
        </div>

        {/* Controls pane */}
        <div className="p-5 space-y-5 bg-[var(--hui-card)]">
          <h3 className="text-sm font-semibold text-[var(--hui-fg)] uppercase tracking-wider">Props</h3>

          {propSchema.map((prop) => (
            <div key={prop.name} className="space-y-1.5">
              <label className="flex items-center gap-2 text-sm font-medium text-[var(--hui-fg)]">
                {prop.label || prop.name}
                {prop.description && (
                  <span className="text-xs text-[var(--hui-muted-fg)] font-normal">
                    — {prop.description}
                  </span>
                )}
              </label>

              {prop.type === "boolean" && (
                <Switch
                  checked={props[prop.name] as boolean}
                  onCheckedChange={(v) => updateProp(prop.name, v)}
                  size="sm"
                />
              )}

              {prop.type === "string" && !prop.options && (
                <Input
                  value={props[prop.name] as string}
                  onChange={(e) => updateProp(prop.name, e.target.value)}
                  size="sm"
                />
              )}

              {prop.type === "number" && (
                <Input
                  type="number"
                  value={String(props[prop.name])}
                  onChange={(e) => updateProp(prop.name, Number(e.target.value))}
                  size="sm"
                />
              )}

              {prop.type === "enum" && prop.options && (
                <div className="flex flex-wrap gap-1.5">
                  {prop.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateProp(prop.name, opt)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer min-h-[36px]",
                        props[prop.name] === opt
                          ? "bg-[var(--hui-primary)] text-white"
                          : "bg-[var(--hui-muted)] text-[var(--hui-muted-fg)] hover:bg-[var(--hui-border)]"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Generated code */}
      <div className="border-t border-[var(--hui-border)]">
        <CodePanel code={generatedCode} language="tsx" filename="usage.tsx" />
      </div>
    </div>
  );
}
