import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { SchemaForm } from "@/components/admin/schema-form";

type NewSchemaPageProps = {
  params: Promise<{ siteSlug: string }>;
};

export default async function NewSchemaPage({ params }: NewSchemaPageProps) {
  const { siteSlug } = await params;

  return (
    <AdminPageShell>
      <AdminPageHeader
        breadcrumbs={[
          { label: "Workspace", href: `/admin/${siteSlug}` },
          {
            label: "Schemas",
            href: `/admin/${siteSlug}/settings/schemas`,
          },
          { label: "New" },
        ]}
        title="New content type"
        action={
          <Link
            href={`/admin/${siteSlug}/settings/schemas`}
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Cancel
          </Link>
        }
      />
      <SchemaForm siteSlug={siteSlug} mode="create" />
    </AdminPageShell>
  );
}
