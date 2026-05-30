import { notFound } from "next/navigation";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { ContentEditor } from "@/components/admin/content-editor/content-editor";
import { getMockContentById } from "@/lib/admin/mock-content";

type ContentEditPageProps = {
  params: Promise<{ siteSlug: string; contentId: string }>;
};

export default async function ContentEditPage({ params }: ContentEditPageProps) {
  const { siteSlug, contentId } = await params;
  const item = getMockContentById(contentId);

  if (!item) {
    notFound();
  }

  return (
    <AdminPageShell fullBleed>
      <ContentEditor siteSlug={siteSlug} mode="edit" initialItem={item} />
    </AdminPageShell>
  );
}
