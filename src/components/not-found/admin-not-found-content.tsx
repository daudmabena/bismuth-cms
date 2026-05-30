import Link from "next/link";

type AdminNotFoundContentProps = {
  siteSlug: string;
};

export function AdminNotFoundContent({ siteSlug }: AdminNotFoundContentProps) {
  return (
    <section
      aria-labelledby="admin-not-found-heading"
      className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm"
    >
      <p className="text-sm font-medium text-slate-500">404</p>
      <h1
        id="admin-not-found-heading"
        className="mt-3 text-2xl font-bold tracking-tight text-slate-900"
      >
        This page could not be found.
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        Check the URL or return to your workspace dashboard.
      </p>
      <Link
        href={`/admin/${siteSlug}`}
        className="mt-6 inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800"
      >
        Back to dashboard
      </Link>
    </section>
  );
}
