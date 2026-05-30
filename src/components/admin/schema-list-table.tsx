import Link from "next/link";
import type { ContentSchema } from "@/lib/admin/mock-schemas";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type SchemaListTableProps = {
  siteSlug: string;
  schemas: ContentSchema[];
};

function TypeBadge({ type }: { type: ContentSchema["type"] }) {
  const isSingle = type === "single";
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
        isSingle
          ? "bg-violet-50 text-violet-700 ring-violet-600/20"
          : "bg-blue-50 text-blue-700 ring-blue-600/20"
      }`}
    >
      {isSingle ? "Single" : "Collection"}
    </span>
  );
}

export function SchemaListTable({ siteSlug, schemas }: SchemaListTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 hover:bg-slate-50/80">
              <TableHead className="font-semibold text-slate-500">Name</TableHead>
              <TableHead className="font-semibold text-slate-500">Slug</TableHead>
              <TableHead className="font-semibold text-slate-500">Type</TableHead>
              <TableHead className="font-semibold text-slate-500">Fields</TableHead>
              <TableHead className="text-right font-semibold text-slate-500">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schemas.map((schema) => (
              <TableRow key={schema.id} className="hover:bg-slate-50/60">
                <TableCell>
                  <div>
                    <p className="font-medium text-slate-900">{schema.name}</p>
                    {schema.description && (
                      <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                        {schema.description}
                      </p>
                    )}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm text-slate-600">
                  {schema.slug}
                </TableCell>
                <TableCell>
                  <TypeBadge type={schema.type} />
                </TableCell>
                <TableCell className="text-slate-600">{schema.fieldCount}</TableCell>
                <TableCell className="text-right">
                  <Link
                    href={`/admin/${siteSlug}/settings/schemas/${schema.id}`}
                    className="text-sm font-medium text-blue-700 hover:text-blue-800"
                  >
                    Edit
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
