"use client";

import type { SchemaField } from "@/lib/admin/mock-schemas";

type CustomFieldsSidebarProps = {
  fields: SchemaField[];
  values: Record<string, string>;
  onChange: (slug: string, value: string) => void;
};

export function CustomFieldsSidebar({
  fields,
  values,
  onChange,
}: CustomFieldsSidebarProps) {
  if (fields.length === 0) return null;

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Custom fields
      </p>
      {fields.map((field) => (
        <div key={field.slug}>
          <label
            htmlFor={`field-${field.slug}`}
            className="mb-1 block text-[13px] text-slate-800"
          >
            {field.name}
          </label>
          {field.fieldType === "textarea" ? (
            <textarea
              id={`field-${field.slug}`}
              rows={2}
              value={values[field.slug] ?? ""}
              onChange={(e) => onChange(field.slug, e.target.value)}
              className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
            />
          ) : field.fieldType === "boolean" ? (
            <select
              id={`field-${field.slug}`}
              value={values[field.slug] ?? "false"}
              onChange={(e) => onChange(field.slug, e.target.value)}
              className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          ) : (
            <input
              id={`field-${field.slug}`}
              type={
                field.fieldType === "number"
                  ? "number"
                  : field.fieldType === "date"
                    ? "date"
                    : "text"
              }
              value={values[field.slug] ?? ""}
              onChange={(e) => onChange(field.slug, e.target.value)}
              className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
            />
          )}
        </div>
      ))}
    </div>
  );
}
