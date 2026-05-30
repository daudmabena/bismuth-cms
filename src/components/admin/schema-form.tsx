"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ContentSchema } from "@/lib/admin/mock-schemas";

type SchemaFormProps = {
  siteSlug: string;
  mode: "create" | "edit";
  initialSchema?: ContentSchema;
};

export function SchemaForm({ siteSlug, mode, initialSchema }: SchemaFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialSchema?.name ?? "");
  const [slug, setSlug] = useState(initialSchema?.slug ?? "");
  const [type, setType] = useState<ContentSchema["type"]>(
    initialSchema?.type ?? "collection"
  );
  const [description, setDescription] = useState(
    initialSchema?.description ?? ""
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      router.push(`/admin/${siteSlug}/settings/schemas`);
    }, 400);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Name
        </label>
        <input
          type="text"
          required
          className="w-full rounded-md border border-slate-300 p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Slug
        </label>
        <input
          type="text"
          required
          className="w-full rounded-md border border-slate-300 p-2 font-mono"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Type
        </label>
        <select
          className="w-full rounded-md border border-slate-300 p-2"
          value={type}
          onChange={(e) =>
            setType(e.target.value as ContentSchema["type"])
          }
        >
          <option value="collection">Collection</option>
          <option value="single">Single</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          className="w-full rounded-md border border-slate-300 p-2"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700 disabled:bg-slate-400"
      >
        {loading
          ? "Saving..."
          : mode === "create"
            ? "Create content type"
            : "Save content type"}
      </button>
    </form>
  );
}
