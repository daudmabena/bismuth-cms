import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { SchemaFieldsEditor } from "@/components/admin/schema-fields-editor";
import { SchemaForm } from "@/components/admin/schema-form";
import { getMockSchemaById } from "@/lib/admin/mock-schemas";

type SchemaEditPageProps = {
  params: Promise<{ siteSlug: string; schemaId: string }>;
};

export default async function SchemaEditPage({ params }: SchemaEditPageProps) {
  const { siteSlug, schemaId } = await params;
  const schema = getMockSchemaById(schemaId);

  if (!schema) {
    notFound();
  }

  return (
    <AdminPageShell>
      <AdminPageHeader
        breadcrumbs={[
          { label: "Workspace", href: `/admin/${siteSlug}` },
          {
            label: "Schemas",
            href: `/admin/${siteSlug}/settings/schemas`,
          },
          { label: schema.name },
        ]}
        title={schema.name}
        action={
          <Link
            href={`/admin/${siteSlug}/settings/schemas`}
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Back to list
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SchemaForm
            siteSlug={siteSlug}
            mode="edit"
            initialSchema={schema}
          />
        </div>
        <div className="lg:col-span-7">
          <SchemaFieldsEditor fields={schema.fields} />
        </div>
      </div>
    </AdminPageShell>
  );
}
