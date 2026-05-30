import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { ContentListTable } from "@/components/admin/content-list-table";
import { IconPlus } from "@/components/admin/icons";
import { getTenantDisplayName } from "@/lib/admin/admin-page";
import { mockContentItems } from "@/lib/admin/mock-content";

type ContentListPageProps = {
  params: Promise<{ siteSlug: string }>;
};

export default async function ContentListPage({ params }: ContentListPageProps) {
  const { siteSlug } = await params;
  const tenantName = getTenantDisplayName(siteSlug);

  return (
    <AdminPageShell>
      <AdminPageHeader
        breadcrumbs={[
          { label: "Workspace", href: `/admin/${siteSlug}` },
          { label: "Content Items" },
        ]}
        title="Content Items"
        description={`All entries across content types in ${tenantName}.`}
        action={
          <Link
            href={`/admin/${siteSlug}/content/new`}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800"
          >
            <IconPlus />
            New Content
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {(["All", "Published", "Draft", "Archived"] as const).map((filter) => (
          <button
            key={filter}
            type="button"
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filter === "All"
                ? "bg-blue-700 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <ContentListTable siteSlug={siteSlug} items={mockContentItems} />
    </AdminPageShell>
  );
}
