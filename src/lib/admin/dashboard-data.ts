export type ActivityRow = {
  title: string;
  contentType: string;
  status: "DRAFT" | "PUBLISHED";
  updatedAt: string;
};

export type DashboardStat = {
  label: string;
  value: string;
  detail?: string;
};

export const TENANT_DISPLAY_NAMES: Record<string, string> = {
  "bismuth-hq": "Bismuth HQ",
};

export function getTenantDisplayName(siteSlug: string): string {
  return TENANT_DISPLAY_NAMES[siteSlug] ?? siteSlug;
}

export const dashboardStats: DashboardStat[] = [
  { label: "Active Content Types", value: "6" },
  { label: "Total Published Items", value: "1,240" },
  {
    label: "Storage Used",
    value: "1.2 GB",
    detail: "10 GB",
  },
  { label: "API Requests — Last 24h", value: "45.2k" },
];

export const recentActivity: ActivityRow[] = [
  {
    title: "Q1 Product Roadmap",
    contentType: "Blog Post",
    status: "PUBLISHED",
    updatedAt: "2 hours ago",
  },
  {
    title: "Enterprise Pricing Page",
    contentType: "Landing Page",
    status: "DRAFT",
    updatedAt: "5 hours ago",
  },
  {
    title: "API Changelog — March 2026",
    contentType: "Blog Post",
    status: "PUBLISHED",
    updatedAt: "Yesterday",
  },
  {
    title: "Customer Success Playbook",
    contentType: "Documentation",
    status: "DRAFT",
    updatedAt: "Yesterday",
  },
  {
    title: "Homepage Hero Refresh",
    contentType: "Landing Page",
    status: "PUBLISHED",
    updatedAt: "2 days ago",
  },
  {
    title: "Security Whitepaper v2",
    contentType: "Resource",
    status: "DRAFT",
    updatedAt: "3 days ago",
  },
];
