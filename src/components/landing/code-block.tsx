"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function highlightLine(line: string) {
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("Authorization:")) {
    return (
      <span className="text-muted-foreground">{line}</span>
    );
  }
  if (trimmed.startsWith("GET ") || trimmed.startsWith("POST ")) {
    const [method, ...rest] = trimmed.split(" ");
    return (
      <>
        <span className="text-[var(--bismuth-teal)]">{method}</span>
        <span className="text-muted-foreground"> </span>
        <span className="text-foreground">{rest.join(" ")}</span>
      </>
    );
  }
  const keyMatch = line.match(/^(\s*)"([^"]+)":(.*)$/);
  if (keyMatch) {
    const [, indent, key, rest] = keyMatch;
    return (
      <>
        {indent}
        <span className="text-[var(--bismuth-violet)]">&quot;{key}&quot;</span>
        <span className="text-muted-foreground">:</span>
        <span className="text-foreground/90">{rest}</span>
      </>
    );
  }
  return <span className="text-muted-foreground">{line}</span>;
}

type CodeBlockProps = {
  title?: string;
  method?: "GET" | "POST";
  path?: string;
  code: string;
  className?: string;
};

export function CodeBlock({
  title,
  method,
  path,
  code,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const copyPayload =
    method && path ? `${method} ${path}\n\n${code}` : code;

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
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
          {method && (
            <span className="shrink-0 rounded-md bg-primary/10 px-2 py-0.5 font-semibold text-primary">
              {method}
            </span>
          )}
          {path && (
            <span className="truncate text-muted-foreground">{path}</span>
          )}
          {title && (
            <span className="text-muted-foreground">{title}</span>
          )}
          {!method && !path && !title && (
            <span className="text-muted-foreground">Code</span>
          )}
        </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={onCopy}
            aria-label={copied ? "Copied to clipboard" : "Copy to clipboard"}
          >
            {copied ? (
              <Check className="size-3.5 text-[var(--bismuth-teal)]" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </Button>
        </div>
      <pre className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed">
        <code>
          {code.split("\n").map((line, i) => (
            <div key={i}>{highlightLine(line)}</div>
          ))}
        </code>
      </pre>
    </div>
  );
}
