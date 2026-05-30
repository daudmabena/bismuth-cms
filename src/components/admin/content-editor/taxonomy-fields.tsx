"use client";

type TaxonomyFieldsProps = {
  excerpt: string;
  categories: string[];
  tags: string[];
  onExcerptChange: (value: string) => void;
  onCategoriesChange: (value: string[]) => void;
  onTagsChange: (value: string[]) => void;
};

const CATEGORY_OPTIONS = [
  "Uncategorized",
  "Product",
  "Roadmap",
  "Engineering",
  "Company",
];

export function TaxonomyFields({
  excerpt,
  categories,
  tags,
  onExcerptChange,
  onCategoriesChange,
  onTagsChange,
}: TaxonomyFieldsProps) {
  const tagsString = tags.join(", ");

  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="content-excerpt"
          className="mb-1.5 block text-[13px] text-slate-800"
        >
          Write an excerpt (optional)
        </label>
        <textarea
          id="content-excerpt"
          rows={3}
          value={excerpt}
          onChange={(e) => onExcerptChange(e.target.value)}
          className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div>
        <label
          htmlFor="content-category"
          className="mb-1.5 block text-[13px] text-slate-800"
        >
          Category
        </label>
        <select
          id="content-category"
          value={categories[0] ?? "Uncategorized"}
          onChange={(e) => onCategoriesChange([e.target.value])}
          className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm text-blue-600 focus:border-blue-500 focus:outline-none"
        >
          {CATEGORY_OPTIONS.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="content-tags"
          className="mb-1.5 block text-[13px] text-slate-800"
        >
          Tags
        </label>
        <input
          id="content-tags"
          type="text"
          value={tagsString}
          onChange={(e) =>
            onTagsChange(
              e.target.value
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
            )
          }
          placeholder="Add tags, comma separated"
          className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
