"use client";

import type { SchemaField } from "@/lib/admin/mock-schemas";

type SchemaFieldsEditorProps = {
  fields: SchemaField[];
};

const FIELD_TYPES = [
  "text",
  "textarea",
  "richtext",
  "number",
  "date",
  "boolean",
  "url",
  "image",
  "file",
] as const;

export function SchemaFieldsEditor({ fields }: SchemaFieldsEditorProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">Fields</h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Field builder preview — changes are not persisted.
        </p>
      </div>
      <div className="divide-y divide-slate-100">
        {fields.map((field) => (
          <div
            key={field.slug}
            className="grid gap-3 px-5 py-4 sm:grid-cols-3 sm:items-center"
          >
            <input
              type="text"
              defaultValue={field.name}
              className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
              aria-label={`Field name ${field.slug}`}
            />
            <input
              type="text"
              defaultValue={field.slug}
              className="rounded-md border border-slate-300 px-2 py-1.5 font-mono text-sm"
              aria-label={`Field slug ${field.slug}`}
            />
            <select
              defaultValue={field.fieldType}
              className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
              aria-label={`Field type ${field.slug}`}
            >
              {FIELD_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        ))}
        <div className="px-5 py-4">
          <button
            type="button"
            onClick={() =>
              alert("Add field simulated — connect to API in a later phase.")
            }
            className="text-sm font-medium text-blue-700 hover:text-blue-800"
          >
            + Add field
          </button>
        </div>
      </div>
    </div>
  );
}
