import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { DeveloperSetupCard } from "@/components/admin/developer-setup-card";
import { IconPlus } from "@/components/admin/icons";
import { StatusBadge } from "@/components/admin/status-badge";
import {
  dashboardStats,
  getTenantDisplayName,
  recentActivity,
} from "@/lib/admin/dashboard-data";

type DashboardPageProps = {
  params: Promise<{ siteSlug: string }>;
};

export default async function AdminDashboardPage({ params }: DashboardPageProps) {
  const { siteSlug } = await params;
  const tenantName = getTenantDisplayName(siteSlug);

  return (
    <AdminPageShell>
      <AdminPageHeader
        breadcrumbs={[
          { label: "Workspace" },
          { label: "Dashboard" },
        ]}
        title={tenantName}
        action={
          <>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-emerald-800">
                API Status: Healthy
              </span>
            </div>
            <Link
              href={`/admin/${siteSlug}/content/new`}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800"
            >
              <IconPlus />
              New Content
            </Link>
          </>
        }
      />

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {stat.value}
              {stat.detail && (
                <span className="ml-1 text-base font-normal text-slate-400">
                  / {stat.detail}
                </span>
              )}
            </p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-semibold text-slate-900">
                Recent Content Activity
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Latest edits across all content types in {tenantName}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-3 font-semibold">Title</th>
                    <th className="px-5 py-3 font-semibold">Content Type</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentActivity.map((row) => (
                    <tr
                      key={row.title}
                      className="transition hover:bg-slate-50/60"
                    >
                      <td className="px-5 py-3.5 font-medium text-slate-900">
                        {row.title}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {row.contentType}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="px-5 py-3.5 text-slate-500">
                        {row.updatedAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4">
          <DeveloperSetupCard siteSlug={siteSlug} />
        </div>
      </section>
    </AdminPageShell>
  );
}
