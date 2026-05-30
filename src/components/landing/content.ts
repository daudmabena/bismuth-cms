export const ADMIN = "/admin";

export const NAV = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "API", href: "#api" },
  { label: "Docs", href: "#docs" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const HERO_TRUST = [
  "Multi-tenant by design",
  "REST-first architecture",
  "No vendor lock-in",
] as const;

export const HERO_SAMPLE = `{
  "id": "cnt_8f2a91bc",
  "site_id": "acme-corp",
  "content_type": "blog-posts",
  "slug": "hello-world",
  "title": "Hello World",
  "status": "Published",
  "fields": {
    "body": "Your first published post.",
    "excerpt": "Welcome to Bismuth."
  },
  "published_at": "2026-05-30T12:00:00.000Z"
}`;

export const API_REQUEST = `GET /api/v1/acme-corp/blog-posts/hello-world
Authorization: Bearer eyJhbG...`;

export const API_RESPONSE = `{
  "id": "cnt_8f2a91bc",
  "site_id": "acme-corp",
  "content_type": "blog-posts",
  "slug": "hello-world",
  "title": "Hello World",
  "status": "Published",
  "fields": {
    "body": "Your first published post.",
    "excerpt": "Welcome to Bismuth."
  },
  "published_at": "2026-05-30T12:00:00.000Z"
}`;

export const FEATURES = [
  {
    title: "Multi-tenant isolation",
    text: "Each site has its own users, content types, content, and media — fully isolated from every other tenant.",
  },
  {
    title: "Dynamic content types",
    text: "Define schemas per site without redeploying your app. Add types and fields as your product evolves.",
  },
  {
    title: "Flexible custom fields",
    text: "Text, rich text, numbers, dates, booleans, JSON, images, and files — model any content structure.",
  },
  {
    title: "Media & document management",
    text: "Upload and serve assets with local or S3 storage, scoped per site with predictable URLs.",
  },
  {
    title: "JWT + role-based access",
    text: "Bearer tokens and API keys with a clear permission ladder from Viewer through Owner.",
  },
  {
    title: "Fast REST API",
    text: "A small surface area, predictable JSON responses, and low latency — built for production frontends.",
  },
] as const;

export const STEPS = [
  {
    step: "1",
    title: "Create a site",
    text: "Spin up a tenant with its own slug. Users, types, and content stay within that boundary.",
  },
  {
    step: "2",
    title: "Define content types & fields",
    text: "Model pages, posts, or products with custom fields tailored to each site's needs.",
  },
  {
    step: "3",
    title: "Publish and fetch via API",
    text: "Write in the admin, then consume clean JSON from any client — web, mobile, or edge.",
  },
] as const;

export const API_POINTS = [
  "Site slug in every path — tenants stay apart",
  "JWT or API key on each request",
  "Custom fields returned with every document",
  "Consistent error shapes and status codes",
] as const;

export const ROLES = [
  {
    name: "Owner",
    text: "Full site access including billing, API keys, and user management.",
  },
  {
    name: "Administrator",
    text: "Manage site configuration, content types, fields, and team members.",
  },
  {
    name: "Editor",
    text: "Create, edit, and publish content. API access includes draft reads.",
  },
  {
    name: "Author",
    text: "Create and edit own content. New entries default to draft status.",
  },
  {
    name: "Viewer",
    text: "Read published content only through the REST API.",
  },
] as const;

export const LOGOS = [
  "Northline",
  "Helix Labs",
  "Waypoint",
  "Cinder Co",
  "Arbor Digital",
] as const;

export const FOOTER = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
  ],
  Developers: [
    { label: "REST API", href: "#api" },
    { label: "Documentation", href: "#docs" },
    { label: "Authentication", href: "#api" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Privacy", href: "#" },
  ],
} as const;
