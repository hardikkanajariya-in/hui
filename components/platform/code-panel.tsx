"use client";

import { useState } from "react";
import { copyToClipboard } from "@/lib/utils";

interface CodePanelProps {
  code: string;
  language?: string;
  filename?: string;
  highlightedHtml?: string;
}

export function CodePanel({ code, language = "tsx", filename, highlightedHtml }: CodePanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(code);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden bg-[#1e1e2e] text-[#cdd6f4]">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-2 border-b border-white/10 bg-white/5">
        <div className="flex items-center gap-2">
          {filename && (
            <span className="text-sm text-white/60 font-mono">{filename}</span>
          )}
          {!filename && language && (
            <span className="text-xs text-white/40 font-mono uppercase">
              {language}
            </span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white/90 transition-colors min-h-[44px] min-w-[44px] justify-center cursor-pointer"
          aria-label="Copy code"
        >
          {copied ? (
            <>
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
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Copied!</span>
            </>
          ) : (
            <>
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
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code body */}
      <div className="p-4 overflow-x-auto overflow-y-auto max-h-[500px] scrollbar-thin [&_pre]:!bg-transparent [&_pre]:!m-0 [&_pre]:!p-0 [&_code]:!bg-transparent">
        {highlightedHtml ? (
          <div
            className="font-mono text-sm [&_pre]:whitespace-pre [&_pre]:overflow-visible"
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
        ) : (
          <pre className="font-mono text-sm whitespace-pre">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
