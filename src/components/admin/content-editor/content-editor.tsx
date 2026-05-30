"use client";

import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import type { MockContentItem } from "@/lib/admin/mock-content";
import {
  getDefaultEditorState,
  getSidebarFields,
  slugify,
  type ContentEditorState,
} from "@/lib/admin/content-editor-defaults";
import { getMockSchemaBySlug } from "@/lib/admin/mock-schemas";
import { ContentEditorLayout } from "./content-editor-layout";
import { ContentEditorMain } from "./content-editor-main";
import { ContentEditorSidebar } from "./content-editor-sidebar";
import { ContentEditorTopBar } from "./content-editor-top-bar";

type ContentEditorProps = {
  siteSlug: string;
  mode: "create" | "edit";
  initialItem?: MockContentItem;
};

export function ContentEditor({
  siteSlug,
  mode,
  initialItem,
}: ContentEditorProps) {
  const router = useRouter();
  const slugTouched = useRef(Boolean(initialItem?.slug));

  const initialSchemaSlug = initialItem?.contentTypeSlug ?? "";
  const [contentTypeSlug, setContentTypeSlug] = useState(initialSchemaSlug);
  const schema = contentTypeSlug
    ? getMockSchemaBySlug(contentTypeSlug)
    : undefined;

  const [state, setState] = useState<ContentEditorState>(() =>
    getDefaultEditorState(initialItem, schema)
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const showTypePicker = mode === "create" && !contentTypeSlug;
  const sidebarFields = schema ? getSidebarFields(schema.fields) : [];

  const patchState = useCallback((patch: Partial<ContentEditorState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleTitleChange = (title: string) => {
    setState((prev) => {
      const next = { ...prev, title };
      if (!slugTouched.current && mode === "create") {
        next.slug = slugify(title);
      }
      return next;
    });
  };

  const handleSlugChange = (slug: string) => {
    slugTouched.current = true;
    patchState({ slug });
  };

  const handleContentTypeChange = (slug: string) => {
    setContentTypeSlug(slug);
    const nextSchema = getMockSchemaBySlug(slug);
    if (nextSchema) {
      setState(getDefaultEditorState(undefined, nextSchema));
      slugTouched.current = false;
    }
  };

  const handleSave = () => {
    if (showTypePicker) return;
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      router.push(`/admin/${siteSlug}/content`);
    }, 400);
  };

  const handleMoveToTrash = () => {
    if (
      !window.confirm(
        "Move this item to trash? This action is simulated in the preview."
      )
    ) {
      return;
    }
    router.push(`/admin/${siteSlug}/content`);
  };

  const handleFieldValueChange = (slug: string, value: string) => {
    setState((prev) => ({
      ...prev,
      fieldValues: { ...prev.fieldValues, [slug]: value },
    }));
  };

  if (showTypePicker) {
    return (
      <div className="flex h-[calc(100dvh-3.5rem)] flex-col bg-white md:h-[calc(100dvh-0px)]">
        <ContentEditorTopBar
          siteSlug={siteSlug}
          saving={false}
          sidebarOpen={false}
          onSave={() => {}}
          onToggleSidebar={() => {}}
        />
        <div className="mx-auto w-full max-w-sm flex-1 p-6">
          <ContentEditorSidebar
            state={state}
            sidebarFields={[]}
            mode={mode}
            showTypePicker
            onStateChange={patchState}
            onFieldValueChange={handleFieldValueChange}
            onContentTypeChange={handleContentTypeChange}
            onMoveToTrash={handleMoveToTrash}
          />
        </div>
      </div>
    );
  }

  return (
    <ContentEditorLayout
      sidebarOpen={sidebarOpen}
      onCloseSidebar={() => setSidebarOpen(false)}
      topBar={
        <ContentEditorTopBar
          siteSlug={siteSlug}
          saving={saving}
          sidebarOpen={sidebarOpen}
          onSave={handleSave}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
        />
      }
      main={
        <ContentEditorMain
          title={state.title}
          body={state.body}
          lastEdited={initialItem?.updatedAt ?? "just now"}
          onTitleChange={handleTitleChange}
          onBodyChange={(body) => patchState({ body })}
        />
      }
      sidebar={
        <ContentEditorSidebar
          state={{
            ...state,
            slug: state.slug,
          }}
          sidebarFields={sidebarFields}
          mode={mode}
          contentTypeSlug={contentTypeSlug}
          showTypePicker={false}
          onStateChange={(patch) => {
            if (patch.slug !== undefined) {
              handleSlugChange(patch.slug);
            } else {
              patchState(patch);
            }
          }}
          onFieldValueChange={handleFieldValueChange}
          onMoveToTrash={handleMoveToTrash}
        />
      }
    />
  );
}
