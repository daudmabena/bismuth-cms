"use client";

import type { ReactNode } from "react";

/** Matches WordPress document panel width (~360px). */
export const CONTENT_EDITOR_SIDEBAR_WIDTH_PX = 360;

type ContentEditorLayoutProps = {
  topBar: ReactNode;
  main: ReactNode;
  sidebar: ReactNode;
  sidebarOpen: boolean;
  onCloseSidebar?: () => void;
};

export function ContentEditorLayout({
  topBar,
  main,
  sidebar,
  sidebarOpen,
  onCloseSidebar,
}: ContentEditorLayoutProps) {
  return (
    <div className="flex h-[calc(100dvh-3.5rem)] flex-col overflow-hidden md:h-[calc(100dvh-0px)]">
      {topBar}
      <div className="relative flex min-h-0 flex-1">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {main}
        </div>
        <aside
          style={{ width: CONTENT_EDITOR_SIDEBAR_WIDTH_PX }}
          className={`absolute inset-y-0 right-0 z-10 shrink-0 overflow-y-auto border-l border-slate-200 bg-white shadow-lg transition-transform lg:static lg:translate-x-0 lg:shadow-none ${
            sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
          }`}
        >
          {sidebar}
        </aside>
        {sidebarOpen && onCloseSidebar && (
          <button
            type="button"
            aria-label="Close sidebar"
            className="absolute inset-0 z-[5] bg-slate-900/20 lg:hidden"
            onClick={onCloseSidebar}
          />
        )}
      </div>
    </div>
  );
}
