import Link from "next/link";
import type { ReactNode } from "react";
import type { BreadcrumbSegment } from "@/lib/admin/admin-page";

type AdminPageHeaderProps = {
  breadcrumbs: BreadcrumbSegment[];
  title: string;
  description?: string;
  action?: ReactNode;
};

export function AdminPageHeader({
  breadcrumbs,
  title,
  description,
  action,
}: AdminPageHeaderProps) {
  return (
    <header className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-500">
          {breadcrumbs.map((segment, index) => (
            <span key={segment.label}>
              {index > 0 && (
                <span className="text-slate-300"> › </span>
              )}
              {segment.href ? (
                <Link
                  href={segment.href}
                  className="hover:text-slate-700 transition"
                >
                  {segment.label}
                </Link>
              ) : (
                <span>{segment.label}</span>
              )}
            </span>
          ))}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>
      {action && <div className="flex flex-wrap items-center gap-3">{action}</div>}
    </header>
  );
}
