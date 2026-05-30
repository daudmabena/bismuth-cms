import { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";

type SiteAdminLayoutProps = {
  children: ReactNode;
  params: Promise<{ siteSlug: string }>;
};

export default async function SiteAdminLayout({
  children,
  params,
}: SiteAdminLayoutProps) {
  const { siteSlug } = await params;

  return <AdminShell siteSlug={siteSlug}>{children}</AdminShell>;
}
