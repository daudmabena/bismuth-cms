"use client";

import { usePathname } from "next/navigation";
import { AdminNotFoundContent } from "@/components/not-found/admin-not-found-content";

export function AdminNotFoundPanel() {
  const pathname = usePathname();
  const siteSlug = pathname?.split("/")[2] ?? "bismuth-hq";

  return <AdminNotFoundContent siteSlug={siteSlug} />;
}
