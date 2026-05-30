export type MockMediaItem = {
  id: string;
  title: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  uploadedAt: string;
  kind: "image" | "document" | "video";
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatMediaSize(bytes: number): string {
  return formatBytes(bytes);
}

export const mockMediaItems: MockMediaItem[] = [
  {
    id: "media-001",
    title: "Hero — Homepage",
    fileName: "hero-homepage.webp",
    mimeType: "image/webp",
    fileSize: 245_600,
    uploadedAt: "2 hours ago",
    kind: "image",
  },
  {
    id: "media-002",
    title: "Product screenshot",
    fileName: "dashboard-preview.png",
    mimeType: "image/png",
    fileSize: 512_000,
    uploadedAt: "Yesterday",
    kind: "image",
  },
  {
    id: "media-003",
    title: "Security Whitepaper",
    fileName: "security-whitepaper-v2.pdf",
    mimeType: "application/pdf",
    fileSize: 2_400_000,
    uploadedAt: "2 days ago",
    kind: "document",
  },
  {
    id: "media-004",
    title: "Brand logo — dark",
    fileName: "bismuth-logo-dark.svg",
    mimeType: "image/svg+xml",
    fileSize: 12_400,
    uploadedAt: "3 days ago",
    kind: "image",
  },
  {
    id: "media-005",
    title: "API overview deck",
    fileName: "api-overview.pptx",
    mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    fileSize: 4_800_000,
    uploadedAt: "4 days ago",
    kind: "document",
  },
  {
    id: "media-006",
    title: "Team photo",
    fileName: "team-2026.jpg",
    mimeType: "image/jpeg",
    fileSize: 1_100_000,
    uploadedAt: "1 week ago",
    kind: "image",
  },
  {
    id: "media-007",
    title: "Onboarding video",
    fileName: "onboarding.mp4",
    mimeType: "video/mp4",
    fileSize: 18_500_000,
    uploadedAt: "1 week ago",
    kind: "video",
  },
  {
    id: "media-008",
    title: "Case study PDF",
    fileName: "northline-case-study.pdf",
    mimeType: "application/pdf",
    fileSize: 890_000,
    uploadedAt: "2 weeks ago",
    kind: "document",
  },
  {
    id: "media-009",
    title: "Icon set",
    fileName: "icons-sprite.svg",
    mimeType: "image/svg+xml",
    fileSize: 48_000,
    uploadedAt: "2 weeks ago",
    kind: "image",
  },
  {
    id: "media-010",
    title: "Newsletter banner",
    fileName: "newsletter-banner.png",
    mimeType: "image/png",
    fileSize: 320_000,
    uploadedAt: "3 weeks ago",
    kind: "image",
  },
];

export const mockStorageUsed = "1.2 GB";
export const mockStorageLimit = "10 GB";
