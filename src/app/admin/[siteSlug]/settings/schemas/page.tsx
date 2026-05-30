import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { SchemaListTable } from "@/components/admin/schema-list-table";
import { IconPlus } from "@/components/admin/icons";
import { getTenantDisplayName } from "@/lib/admin/admin-page";
import { mockSchemas } from "@/lib/admin/mock-schemas";

type SchemasListPageProps = {
  params: Promise<{ siteSlug: string }>;
};

export default async function SchemasListPage({ params }: SchemasListPageProps) {
  const { siteSlug } = await params;
  const tenantName = getTenantDisplayName(siteSlug);

  return (
    <AdminPageShell>
      <AdminPageHeader
        breadcrumbs={[
          { label: "Workspace", href: `/admin/${siteSlug}` },
          { label: "Content Type Builder" },
        ]}
        title="Content Type Builder"
        description={`Define schemas and custom fields for ${tenantName}.`}
        action={
          <Link
            href={`/admin/${siteSlug}/settings/schemas/new`}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800"
          >
            <IconPlus />
            New content type
          </Link>
        }
      />
      <SchemaListTable siteSlug={siteSlug} schemas={mockSchemas} />
    </AdminPageShell>
  );
}
