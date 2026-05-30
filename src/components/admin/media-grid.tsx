"use client";

import { useRef, useState } from "react";
import { formatMediaSize, type MockMediaItem } from "@/lib/admin/mock-media";

function MediaKindIcon({ kind }: { kind: MockMediaItem["kind"] }) {
  const label =
    kind === "image" ? "IMG" : kind === "video" ? "VID" : "DOC";
  return (
    <div className="flex h-full min-h-[120px] items-center justify-center rounded-t-lg bg-slate-100 text-sm font-semibold text-slate-400">
      {label}
    </div>
  );
}

type MediaGridProps = {
  items: MockMediaItem[];
};

export function MediaGrid({ items }: MediaGridProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);

  const handleUploadClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadMessage(
        `Upload simulated: "${file.name}" (${formatMediaSize(file.size)})`
      );
      window.setTimeout(() => setUploadMessage(null), 4000);
    }
    e.target.value = "";
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={handleFileChange}
          aria-hidden
        />
        <button
          type="button"
          onClick={handleUploadClick}
          className="inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800"
        >
          Upload file
        </button>
        {uploadMessage && (
          <p className="text-sm text-emerald-700">{uploadMessage}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <MediaKindIcon kind={item.kind} />
            <div className="p-3">
              <p className="truncate text-sm font-medium text-slate-900">
                {item.title}
              </p>
              <p className="mt-0.5 truncate font-mono text-xs text-slate-500">
                {item.fileName}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {formatMediaSize(item.fileSize)} · {item.uploadedAt}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
