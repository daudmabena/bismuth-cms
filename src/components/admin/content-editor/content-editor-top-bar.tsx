"use client";

import Link from "next/link";
import { PanelRightClose, PanelRightOpen } from "lucide-react";

type ContentEditorTopBarProps = {
  siteSlug: string;
  saving: boolean;
  sidebarOpen: boolean;
  onSave: () => void;
  onToggleSidebar: () => void;
  backHref?: string;
};

export function ContentEditorTopBar({
  siteSlug,
  saving,
  sidebarOpen,
  onSave,
  onToggleSidebar,
  backHref,
}: ContentEditorTopBarProps) {
  const listHref = backHref ?? `/admin/${siteSlug}/content`;

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
      <div className="flex items-center gap-3">
        <Link
          href={listHref}
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          ← Content
        </Link>
        <button
          type="button"
          onClick={onToggleSidebar}
          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
        >
          {sidebarOpen ? (
            <PanelRightClose className="size-5" />
          ) : (
            <PanelRightOpen className="size-5" />
          )}
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="rounded-md bg-blue-700 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-blue-800 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </header>
  );
}
