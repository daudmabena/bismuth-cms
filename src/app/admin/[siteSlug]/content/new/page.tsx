import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { ContentEditor } from "@/components/admin/content-editor/content-editor";

type NewContentPageProps = {
  params: Promise<{ siteSlug: string }>;
};

export default async function NewContentPage({ params }: NewContentPageProps) {
  const { siteSlug } = await params;

  return (
    <AdminPageShell fullBleed>
      <ContentEditor siteSlug={siteSlug} mode="create" />
    </AdminPageShell>
  );
}
