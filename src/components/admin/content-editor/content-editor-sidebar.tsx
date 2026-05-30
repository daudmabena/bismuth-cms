"use client";

import { Check, X } from "lucide-react";
import type { ContentEditorState } from "@/lib/admin/content-editor-defaults";
import { formatPublishDisplay } from "@/lib/admin/content-editor-defaults";
import type { SchemaField } from "@/lib/admin/mock-schemas";
import { getMockSchemasForForm } from "@/lib/admin/mock-schemas";
import { CustomFieldsSidebar } from "./custom-fields-sidebar";
import { FeaturedImageControl } from "./featured-image-control";
import { NewsletterUpsellPanel } from "./newsletter-upsell-panel";
import { SeoUpsellPanel } from "./seo-upsell-panel";
import {
  SidebarLinkValue,
  SidebarSettingRow,
} from "./sidebar-setting-row";
import { SidebarSection } from "./sidebar-section";
import { TaxonomyFields } from "./taxonomy-fields";

function toDatetimeLocalValue(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

type ContentEditorSidebarProps = {
  state: ContentEditorState;
  sidebarFields: SchemaField[];
  mode: "create" | "edit";
  contentTypeSlug?: string;
  onStateChange: (patch: Partial<ContentEditorState>) => void;
  onFieldValueChange: (slug: string, value: string) => void;
  onContentTypeChange?: (slug: string) => void;
  onMoveToTrash: () => void;
  showTypePicker: boolean;
};

export function ContentEditorSidebar({
  state,
  sidebarFields,
  mode,
  contentTypeSlug,
  onStateChange,
  onFieldValueChange,
  onContentTypeChange,
  onMoveToTrash,
  showTypePicker,
}: ContentEditorSidebarProps) {
  const contentTypes = getMockSchemasForForm();
  const statusLabel =
    state.status === "PUBLISHED"
      ? "Published"
      : state.status === "ARCHIVED"
        ? "Archived"
        : "Draft";

  return (
    <div className="flex h-full flex-col">
      <div className="flex border-b border-slate-200">
        <button
          type="button"
          className="flex-1 border-b-2 border-blue-600 px-4 py-2.5 text-sm font-medium text-slate-900"
        >
          Post
        </button>
        <button
          type="button"
          disabled
          className="flex-1 px-4 py-2.5 text-sm text-slate-400 cursor-not-allowed"
          title="Block settings coming soon"
        >
          Block
        </button>
        <div className="flex w-10 items-center justify-center border-l border-slate-100">
          <X className="size-4 text-slate-400 lg:hidden" aria-hidden />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {showTypePicker && (
          <SidebarSection>
            <label
              htmlFor="content-type-select"
              className="mb-1.5 block text-[13px] font-medium text-slate-800"
            >
              Content type
            </label>
            <select
              id="content-type-select"
              value={contentTypeSlug ?? ""}
              onChange={(e) => onContentTypeChange?.(e.target.value)}
              className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
            >
              <option value="">— Choose type —</option>
              {contentTypes.map((t) => (
                <option key={t.id} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
          </SidebarSection>
        )}

        {!showTypePicker && (
          <>
            <SidebarSection>
              <FeaturedImageControl
                imageUrl={state.featuredImage}
                onSelect={(url) => onStateChange({ featuredImage: url })}
              />
            </SidebarSection>

            <SidebarSection>
              <SidebarSettingRow label="Status">
                <span className="inline-flex items-center gap-1 text-blue-600">
                  {state.status === "PUBLISHED" && (
                    <Check className="size-3.5" aria-hidden />
                  )}
                  {statusLabel}
                </span>
              </SidebarSettingRow>
              <SidebarSettingRow label="Publish">
                <input
                  type="datetime-local"
                  value={toDatetimeLocalValue(state.publishedAtIso)}
                  onChange={(e) => {
                    const iso = new Date(e.target.value).toISOString();
                    onStateChange({
                      publishedAtIso: iso,
                      publishedAt: formatPublishDisplay(iso),
                    });
                  }}
                  className="cursor-pointer border-0 bg-transparent p-0 text-right text-sm text-blue-600 focus:outline-none focus:ring-0"
                />
              </SidebarSettingRow>
              <SidebarSettingRow label="Slug">
                <input
                  type="text"
                  value={state.slug}
                  onChange={(e) => onStateChange({ slug: e.target.value })}
                  className="w-full min-w-0 border-0 bg-transparent p-0 text-right text-blue-600 focus:outline-none focus:ring-0"
                />
              </SidebarSettingRow>
              <SidebarSettingRow label="Author">
                <SidebarLinkValue>{state.author}</SidebarLinkValue>
              </SidebarSettingRow>
              <SidebarSettingRow label="Template">
                <SidebarLinkValue>{state.template}</SidebarLinkValue>
              </SidebarSettingRow>
              <SidebarSettingRow label="Discussion">
                <SidebarLinkValue>{state.discussion}</SidebarLinkValue>
              </SidebarSettingRow>
              <SidebarSettingRow label="Format">
                <SidebarLinkValue>{state.format}</SidebarLinkValue>
              </SidebarSettingRow>
            </SidebarSection>

            <SidebarSection>
              <TaxonomyFields
                excerpt={state.excerpt}
                categories={state.categories}
                tags={state.tags}
                onExcerptChange={(excerpt) => onStateChange({ excerpt })}
                onCategoriesChange={(categories) =>
                  onStateChange({ categories })
                }
                onTagsChange={(tags) => onStateChange({ tags })}
              />
            </SidebarSection>

            {sidebarFields.length > 0 && (
              <SidebarSection>
                <CustomFieldsSidebar
                  fields={sidebarFields}
                  values={state.fieldValues}
                  onChange={onFieldValueChange}
                />
              </SidebarSection>
            )}

            <SeoUpsellPanel />
            <NewsletterUpsellPanel />

            {mode === "edit" && (
              <SidebarSection>
                <button
                  type="button"
                  onClick={onMoveToTrash}
                  className="w-full rounded border border-red-300 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  Move to trash
                </button>
              </SidebarSection>
            )}
          </>
        )}
      </div>
    </div>
  );
}
