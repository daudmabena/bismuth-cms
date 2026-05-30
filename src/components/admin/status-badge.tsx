import type { ContentStatus } from "@/lib/admin/mock-content";

type StatusBadgeProps = {
  status: ContentStatus | "DRAFT" | "PUBLISHED";
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles =
    status === "PUBLISHED"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
      : status === "ARCHIVED"
        ? "bg-slate-100 text-slate-600 ring-slate-500/20"
        : "bg-amber-50 text-amber-700 ring-amber-600/20";

  const label =
    status === "PUBLISHED"
      ? "Published"
      : status === "ARCHIVED"
        ? "Archived"
        : "Draft";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles}`}
    >
      {label}
    </span>
  );
}
