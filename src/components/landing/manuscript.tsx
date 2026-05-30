"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

function JsonLine({ line }: { line: string }) {
  const trimmed = line.trim();
  if (trimmed.startsWith("//")) {
    return <div style={{ color: "var(--wabi-ink-faint)" }}>{line}</div>;
  }
  const m = line.match(/^(\s*)"([^"]+)":(.*)$/);
  if (m) {
    const [, indent, key, rest] = m;
    return (
      <div>
        {indent}
        <span style={{ color: "var(--wabi-stone)" }}>&quot;{key}&quot;</span>
        <span style={{ color: "var(--wabi-ink-faint)" }}>:</span>
        <span style={{ color: "var(--wabi-ink-muted)" }}>{rest}</span>
      </div>
    );
  }
  return <div style={{ color: "var(--wabi-ink-faint)" }}>{line}</div>;
}

type ManuscriptProps = {
  method: "GET" | "POST";
  path: string;
  body: string;
  className?: string;
};

export function Manuscript({ method, path, body, className }: ManuscriptProps) {
  const [copied, setCopied] = useState(false);
  const copyPayload = `${method} ${path}\n\n${body}`;

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(copyPayload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={cn("wabi-panel wabi-manuscript", className)}>
      <div className="wabi-manuscript__bar">
        <span className="wabi-manuscript__tag">{method}</span>
        <span className="wabi-manuscript__path">{path}</span>
        <button
          type="button"
          className="wabi-manuscript__copy"
          onClick={onCopy}
          aria-label={copied ? "Copied" : "Copy"}
        >
          {copied ? (
            <Check className="size-4" strokeWidth={1.75} aria-hidden />
          ) : (
            <Copy className="size-4" strokeWidth={1.75} aria-hidden />
          )}
        </button>
      </div>
      <pre className="wabi-manuscript__body">
        <code>
          {body.split("\n").map((line, i) => (
            <JsonLine key={i} line={line} />
          ))}
        </code>
      </pre>
    </div>
  );
}
