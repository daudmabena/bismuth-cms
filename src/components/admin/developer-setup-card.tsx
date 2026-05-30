"use client";

import { useState } from "react";

type DeveloperSetupCardProps = {
  siteSlug: string;
};

export function DeveloperSetupCard({ siteSlug }: DeveloperSetupCardProps) {
  const defaultCommand = `curl -H "x-bismuth-api-key: MY_KEY" \\\n  https://api.bismuth.cms/v1/${siteSlug}/posts`;
  const [command, setCommand] = useState(defaultCommand);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Quick Developer Setup
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Query published posts for this tenant using your API key.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <label htmlFor="api-command" className="sr-only">
        Sample API curl command
      </label>
      <textarea
        id="api-command"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
        spellCheck={false}
        rows={5}
        className="w-full resize-y rounded-lg border border-slate-800 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300 outline-none ring-blue-500 focus:ring-2"
      />

      <p className="mt-3 text-xs text-slate-500">
        Replace <code className="text-blue-700">MY_KEY</code> with your tenant
        API key from Team Access settings.
      </p>
    </div>
  );
}
