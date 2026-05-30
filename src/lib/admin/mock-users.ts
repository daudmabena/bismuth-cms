export type SiteRole =
  | "OWNER"
  | "ADMINISTRATOR"
  | "EDITOR"
  | "AUTHOR"
  | "VIEWER";

export type MockSiteUser = {
  id: string;
  name: string;
  email: string;
  role: SiteRole;
  status: "active" | "invited" | "suspended";
  lastActive?: string;
};

export const mockSiteUsers: MockSiteUser[] = [
  {
    id: "user-001",
    name: "Alex Editor",
    email: "alex@bismuth.cms",
    role: "EDITOR",
    status: "active",
    lastActive: "Online now",
  },
  {
    id: "user-002",
    name: "Sam Owner",
    email: "sam@bismuth.cms",
    role: "OWNER",
    status: "active",
    lastActive: "2 hours ago",
  },
  {
    id: "user-003",
    name: "Jordan Admin",
    email: "jordan@bismuth.cms",
    role: "ADMINISTRATOR",
    status: "active",
    lastActive: "Yesterday",
  },
  {
    id: "user-004",
    name: "Casey Author",
    email: "casey@bismuth.cms",
    role: "AUTHOR",
    status: "active",
    lastActive: "3 days ago",
  },
  {
    id: "user-005",
    name: "Riley Viewer",
    email: "riley@partner.io",
    role: "VIEWER",
    status: "invited",
    lastActive: "Invite pending",
  },
];

export const ROLE_LABELS: Record<SiteRole, string> = {
  OWNER: "Owner",
  ADMINISTRATOR: "Administrator",
  EDITOR: "Editor",
  AUTHOR: "Author",
  VIEWER: "Viewer",
};
