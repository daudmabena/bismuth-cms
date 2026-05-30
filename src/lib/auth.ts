import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  signToken,
  verifyToken,
  validateApiKey,
  type JWTPayload,
} from "@/lib/auth-token";

export type { JWTPayload } from "@/lib/auth-token";
export { signToken, verifyToken, validateApiKey };

export interface SiteContext {
  siteId: string;
  role: string;
  userId: string;
}

export async function getSiteContext(
  req: NextRequest,
  siteSlug: string
): Promise<SiteContext | null> {
  const apiKey = req.headers.get("x-bismuth-api-key");
  if (validateApiKey(apiKey)) {
    const site = await prisma.site.findUnique({ where: { slug: siteSlug } });
    if (!site) return null;
    return { siteId: site.id, role: "OWNER", userId: "system-api" };
  }

  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;

  const token = authHeader.slice("Bearer ".length);
  const decoded = await verifyToken(token);
  if (!decoded) return null;

  const site = await prisma.site.findUnique({ where: { slug: siteSlug } });
  if (!site) return null;

  const siteUser = await prisma.siteUser.findUnique({
    where: {
      siteId_userId: { siteId: site.id, userId: decoded.userId },
    },
  });

  if (!siteUser) return null;

  return {
    siteId: site.id,
    role: siteUser.role,
    userId: decoded.userId,
  };
}

export function checkPermission(
  userRole: string,
  requiredRoles: string[]
): boolean {
  const rolesOrder = ["VIEWER", "AUTHOR", "EDITOR", "ADMINISTRATOR", "OWNER"];
  const userRank = rolesOrder.indexOf(userRole);
  if (userRank === -1) return false;

  const minRequiredRank = Math.min(
    ...requiredRoles.map((r) => rolesOrder.indexOf(r))
  );
  return userRank >= minRequiredRank;
}
