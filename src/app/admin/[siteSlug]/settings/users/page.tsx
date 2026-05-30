import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { InviteUserDialog } from "@/components/admin/invite-user-dialog";
import { UsersTable } from "@/components/admin/users-table";
import { getTenantDisplayName } from "@/lib/admin/admin-page";
import { mockSiteUsers } from "@/lib/admin/mock-users";

type UsersPageProps = {
  params: Promise<{ siteSlug: string }>;
};

export default async function UsersPage({ params }: UsersPageProps) {
  const { siteSlug } = await params;
  const tenantName = getTenantDisplayName(siteSlug);

  return (
    <AdminPageShell>
      <AdminPageHeader
        breadcrumbs={[
          { label: "Workspace", href: `/admin/${siteSlug}` },
          { label: "Team Access" },
        ]}
        title="Team Access"
        description={`Manage members and API access for ${tenantName}.`}
        action={<InviteUserDialog />}
      />

      <UsersTable users={mockSiteUsers} />

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">API keys</h2>
        <p className="mt-1 text-sm text-slate-500">
          Use a tenant API key in the{" "}
          <code className="text-blue-700">x-bismuth-api-key</code> header for
          server-to-server requests. Keys are managed here in a future release.
        </p>
        <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900 p-4 font-mono text-xs text-emerald-300">
          curl -H &quot;x-bismuth-api-key: MY_KEY&quot; \<br />
          &nbsp;&nbsp;https://api.bismuth.cms/v1/{siteSlug}/blog-posts
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Replace <code className="text-blue-700">MY_KEY</code> with your tenant
          API key from Team Access settings.
        </p>
      </section>
    </AdminPageShell>
  );
}
