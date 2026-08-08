"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface DocsCodeBlockProps {
  code: string;
  language?: string;
}

export default function DocsCodeBlock({ code, language = "bash" }: DocsCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard API unavailable — fail silently
    }
  };

  const lines = code.split("\n");

  return (
    <div className="card my-5 overflow-hidden">
      <div className="flex items-center justify-between border-b border-border bg-surface-2/60 px-4 py-2.5">
        <span className="font-mono text-xs uppercase tracking-wide text-muted">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted transition-colors hover:bg-surface hover:text-foreground"
        >
          {copied ? (
            <>
              <Check size={13} className="text-purple-soft" />
              Copied
            </>
          ) : (
            <>
              <Copy size={13} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-7 text-foreground/90">
        <code>
          {lines.map((line, idx) => (
            <div key={idx}>{line || "\u00A0"}</div>
          ))}
        </code>
      </pre>
    </div>
  );
}
