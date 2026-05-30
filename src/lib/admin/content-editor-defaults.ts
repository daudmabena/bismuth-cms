import type { MockContentItem } from "./mock-content";
import type { ContentSchema, SchemaField } from "./mock-schemas";
import { mockSchemas } from "./mock-schemas";

export type ContentEditorState = {
  title: string;
  slug: string;
  body: string;
  bodyFieldSlug: string;
  excerpt: string;
  status: MockContentItem["status"];
  categories: string[];
  tags: string[];
  author: string;
  publishedAt: string;
  publishedAtIso: string;
  template: string;
  discussion: string;
  format: string;
  featuredImage: string | null;
  fieldValues: Record<string, string>;
};

const DEFAULT_AUTHOR = "Daud Mabena";
const DEFAULT_DISCUSSION = "Open";
const DEFAULT_FORMAT = "Standard";
const DEFAULT_CATEGORIES = ["Uncategorized"];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function formatPublishDisplay(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function getSchemaBySlug(slug: string): ContentSchema | undefined {
  return mockSchemas.find((s) => s.slug === slug);
}

export function getPrimaryRichtextField(
  fields: SchemaField[]
): SchemaField | undefined {
  return fields.find((f) => f.fieldType === "richtext");
}

export function getSidebarFields(fields: SchemaField[]): SchemaField[] {
  const richtextSlug = getPrimaryRichtextField(fields)?.slug;
  return fields.filter(
    (f) =>
      f.fieldType !== "richtext" &&
      f.slug !== "excerpt" &&
      f.slug !== "summary"
  );
}

export function getDefaultEditorState(
  initialItem?: MockContentItem,
  schema?: Pick<ContentSchema, "name" | "slug" | "fields">
): ContentEditorState {
  const now = new Date();
  const publishedAtIso = now.toISOString();
  const fields = schema?.fields ?? [];
  const richtextField = getPrimaryRichtextField(fields);
  const bodyFieldSlug = richtextField?.slug ?? "body";

  let body = "";
  if (initialItem?.fieldValues) {
    body =
      initialItem.fieldValues[bodyFieldSlug] ??
      initialItem.fieldValues.post_content ??
      initialItem.fieldValues.body ??
      initialItem.fieldValues.content ??
      "";
  }
  if (body && !body.startsWith("<")) {
    body = `<p>${body}</p>`;
  }

  const excerpt =
    initialItem?.summary ??
    initialItem?.fieldValues?.excerpt ??
    initialItem?.fieldValues?.summary ??
    "";

  const fieldValues = { ...(initialItem?.fieldValues ?? {}) };
  delete fieldValues[bodyFieldSlug];
  delete fieldValues.excerpt;
  delete fieldValues.summary;

  return {
    title: initialItem?.title ?? "",
    slug: initialItem?.slug ?? "",
    body,
    bodyFieldSlug,
    excerpt,
    status: initialItem?.status ?? "DRAFT",
    categories: initialItem?.categories ?? [...DEFAULT_CATEGORIES],
    tags: initialItem?.tags ?? [],
    author: initialItem?.author ?? DEFAULT_AUTHOR,
    publishedAt: formatPublishDisplay(publishedAtIso),
    publishedAtIso,
    template: initialItem?.template ?? schema?.name ?? "Single Posts",
    discussion: initialItem?.discussion ?? DEFAULT_DISCUSSION,
    format: initialItem?.format ?? DEFAULT_FORMAT,
    featuredImage: initialItem?.featuredImage ?? null,
    fieldValues,
  };
}

export function countWords(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return 0;
  return text.split(" ").filter(Boolean).length;
}

export function estimateReadMinutes(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / 200));
}
