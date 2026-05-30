export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type MockContentItem = {
  id: string;
  title: string;
  slug: string;
  contentType: string;
  contentTypeSlug: string;
  schemaId: string;
  status: ContentStatus;
  updatedAt: string;
  summary?: string;
  fieldValues?: Record<string, string>;
  excerpt?: string;
  categories?: string[];
  tags?: string[];
  author?: string;
  publishedAtIso?: string;
  template?: string;
  discussion?: string;
  format?: string;
  featuredImage?: string | null;
};

export const mockContentItems: MockContentItem[] = [
  {
    id: "cnt-001",
    title: "Q1 Product Roadmap",
    slug: "q1-product-roadmap",
    contentType: "Blog Post",
    contentTypeSlug: "blog-posts",
    schemaId: "schema-blog",
    status: "PUBLISHED",
    updatedAt: "2 hours ago",
    summary: "What we are shipping in Q1.",
    excerpt: "What we are shipping in Q1.",
    categories: ["Product", "Roadmap"],
    tags: ["q1", "roadmap"],
    author: "Daud Mabena",
    template: "Blog Post",
    fieldValues: {
      post_content: "<p>Our Q1 roadmap covers API improvements, multi-tenant tooling, and a refreshed admin experience.</p>",
      read_time_minutes: "8",
    },
  },
  {
    id: "cnt-002",
    title: "Enterprise Pricing Page",
    slug: "enterprise-pricing",
    contentType: "Landing Page",
    contentTypeSlug: "landing-pages",
    schemaId: "schema-landing",
    status: "DRAFT",
    updatedAt: "5 hours ago",
    summary: "Pricing tiers for enterprise customers.",
  },
  {
    id: "cnt-003",
    title: "API Changelog — March 2026",
    slug: "api-changelog-march-2026",
    contentType: "Blog Post",
    contentTypeSlug: "blog-posts",
    schemaId: "schema-blog",
    status: "PUBLISHED",
    updatedAt: "Yesterday",
  },
  {
    id: "cnt-004",
    title: "Customer Success Playbook",
    slug: "customer-success-playbook",
    contentType: "Documentation",
    contentTypeSlug: "documentation",
    schemaId: "schema-docs",
    status: "DRAFT",
    updatedAt: "Yesterday",
  },
  {
    id: "cnt-005",
    title: "Homepage Hero Refresh",
    slug: "homepage-hero-refresh",
    contentType: "Landing Page",
    contentTypeSlug: "landing-pages",
    schemaId: "schema-landing",
    status: "PUBLISHED",
    updatedAt: "2 days ago",
  },
  {
    id: "cnt-006",
    title: "Security Whitepaper v2",
    slug: "security-whitepaper-v2",
    contentType: "Resource",
    contentTypeSlug: "resources",
    schemaId: "schema-resource",
    status: "DRAFT",
    updatedAt: "3 days ago",
  },
  {
    id: "cnt-007",
    title: "Getting Started Guide",
    slug: "getting-started",
    contentType: "Documentation",
    contentTypeSlug: "documentation",
    schemaId: "schema-docs",
    status: "PUBLISHED",
    updatedAt: "4 days ago",
  },
  {
    id: "cnt-008",
    title: "Welcome to Bismuth",
    slug: "welcome",
    contentType: "Blog Post",
    contentTypeSlug: "blog-posts",
    schemaId: "schema-blog",
    status: "ARCHIVED",
    updatedAt: "1 week ago",
  },
];

export function getMockContentById(contentId: string): MockContentItem | undefined {
  return mockContentItems.find((item) => item.id === contentId);
}
