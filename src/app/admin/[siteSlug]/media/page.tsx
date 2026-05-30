import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { MediaGrid } from "@/components/admin/media-grid";
import { getTenantDisplayName } from "@/lib/admin/admin-page";
import {
  mockMediaItems,
  mockStorageLimit,
  mockStorageUsed,
} from "@/lib/admin/mock-media";

type MediaPageProps = {
  params: Promise<{ siteSlug: string }>;
};

export default async function MediaPage({ params }: MediaPageProps) {
  const { siteSlug } = await params;
  const tenantName = getTenantDisplayName(siteSlug);

  return (
    <AdminPageShell>
      <AdminPageHeader
        breadcrumbs={[
          { label: "Workspace", href: `/admin/${siteSlug}` },
          { label: "Media & Assets" },
        ]}
        title="Media & Assets"
        description={`Uploads and documents for ${tenantName}.`}
        action={
          <div className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
            Storage: {mockStorageUsed} / {mockStorageLimit}
          </div>
        }
      />
      <MediaGrid items={mockMediaItems} />
    </AdminPageShell>
  );
}
