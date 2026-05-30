"use client";

import { usePathname } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminNotFoundContent } from "@/components/not-found/admin-not-found-content";
import { MarketingNotFoundPage } from "@/components/not-found/marketing-not-found-page";

function getAdminSiteSlug(pathname: string | null): string | null {
  if (!pathname?.startsWith("/admin/")) {
    return null;
  }

  const siteSlug = pathname.split("/")[2];
  return siteSlug || null;
}

export function ContextualNotFound() {
  const pathname = usePathname();
  const siteSlug = getAdminSiteSlug(pathname);

  if (siteSlug) {
    return (
      <AdminShell siteSlug={siteSlug}>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <AdminNotFoundContent siteSlug={siteSlug} />
        </div>
      </AdminShell>
    );
  }

  return <MarketingNotFoundPage />;
}
