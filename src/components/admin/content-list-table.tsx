import Link from "next/link";
import { StatusBadge } from "@/components/admin/status-badge";
import type { MockContentItem } from "@/lib/admin/mock-content";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type ContentListTableProps = {
  siteSlug: string;
  items: MockContentItem[];
};

export function ContentListTable({ siteSlug, items }: ContentListTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 hover:bg-slate-50/80">
              <TableHead className="font-semibold text-slate-500">Title</TableHead>
              <TableHead className="font-semibold text-slate-500">Type</TableHead>
              <TableHead className="font-semibold text-slate-500">Status</TableHead>
              <TableHead className="font-semibold text-slate-500">Updated</TableHead>
              <TableHead className="text-right font-semibold text-slate-500">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((row) => (
              <TableRow key={row.id} className="hover:bg-slate-50/60">
                <TableCell className="font-medium text-slate-900">
                  {row.title}
                </TableCell>
                <TableCell className="text-slate-600">{row.contentType}</TableCell>
                <TableCell>
                  <StatusBadge status={row.status} />
                </TableCell>
                <TableCell className="text-slate-500">{row.updatedAt}</TableCell>
                <TableCell className="text-right">
                  <Link
                    href={`/admin/${siteSlug}/content/${row.id}`}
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
