export type SchemaField = {
  slug: string;
  name: string;
  fieldType: string;
  isRequired?: boolean;
};

export type ContentSchema = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  type: "collection" | "single";
  fieldCount: number;
  fields: SchemaField[];
};

export const mockSchemas: ContentSchema[] = [
  {
    id: "schema-blog",
    name: "Blog Post",
    slug: "blog-posts",
    description: "Articles, changelogs, and product updates.",
    type: "collection",
    fieldCount: 4,
    fields: [
      { slug: "post_content", name: "Body Rich Text", fieldType: "richtext", isRequired: true },
      { slug: "excerpt", name: "Excerpt", fieldType: "textarea" },
      { slug: "read_time_minutes", name: "Read Time", fieldType: "number" },
      { slug: "hero_image", name: "Hero Image", fieldType: "image" },
    ],
  },
  {
    id: "schema-landing",
    name: "Landing Page",
    slug: "landing-pages",
    description: "Marketing pages with flexible sections.",
    type: "collection",
    fieldCount: 5,
    fields: [
      { slug: "headline", name: "Headline", fieldType: "text", isRequired: true },
      { slug: "subheadline", name: "Subheadline", fieldType: "text" },
      { slug: "body", name: "Body", fieldType: "richtext" },
      { slug: "cta_label", name: "CTA Label", fieldType: "text" },
      { slug: "cta_url", name: "CTA URL", fieldType: "url" },
    ],
  },
  {
    id: "schema-docs",
    name: "Documentation",
    slug: "documentation",
    description: "Help center and internal playbooks.",
    type: "collection",
    fieldCount: 3,
    fields: [
      { slug: "content", name: "Content", fieldType: "richtext", isRequired: true },
      { slug: "category", name: "Category", fieldType: "text" },
      { slug: "sort_order", name: "Sort Order", fieldType: "number" },
    ],
  },
  {
    id: "schema-resource",
    name: "Resource",
    slug: "resources",
    description: "Downloadable assets and whitepapers.",
    type: "collection",
    fieldCount: 4,
    fields: [
      { slug: "summary", name: "Summary", fieldType: "textarea" },
      { slug: "file", name: "File", fieldType: "file", isRequired: true },
      { slug: "published_date", name: "Published Date", fieldType: "date" },
      { slug: "featured", name: "Featured", fieldType: "boolean" },
    ],
  },
  {
    id: "schema-home",
    name: "Homepage",
    slug: "homepage",
    description: "Single entry for the site homepage.",
    type: "single",
    fieldCount: 3,
    fields: [
      { slug: "hero_title", name: "Hero Title", fieldType: "text", isRequired: true },
      { slug: "hero_subtitle", name: "Hero Subtitle", fieldType: "text" },
      { slug: "hero_image", name: "Hero Image", fieldType: "image" },
    ],
  },
  {
    id: "schema-settings",
    name: "Site Settings",
    slug: "site-settings",
    description: "Global site configuration (single type).",
    type: "single",
    fieldCount: 2,
    fields: [
      { slug: "site_tagline", name: "Tagline", fieldType: "text" },
      { slug: "footer_text", name: "Footer Text", fieldType: "textarea" },
    ],
  },
];

export function getMockSchemaById(schemaId: string): ContentSchema | undefined {
  return mockSchemas.find((s) => s.id === schemaId);
}

export function getMockSchemaBySlug(slug: string): ContentSchema | undefined {
  return mockSchemas.find((s) => s.slug === slug);
}

export function getMockSchemasForForm(): Pick<ContentSchema, "id" | "name" | "slug" | "fields">[] {
  return mockSchemas
    .filter((s) => s.type === "collection")
    .map(({ id, name, slug, fields }) => ({ id, name, slug, fields }));
}
