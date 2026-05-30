import { jwtVerify, SignJWT } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback-secret-use-proper-env"
);

export interface JWTPayload {
  userId: string;
  email: string;
}

export async function signToken(payload: JWTPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const userId = payload.userId;
    const email = payload.email;
    if (typeof userId !== "string" || typeof email !== "string") {
      return null;
    }
    return { userId, email };
  } catch {
    return null;
  }
}

export function validateApiKey(apiKey: string | null): boolean {
  const expected = process.env.BISMUTH_GLOBAL_API_KEY;
  return Boolean(expected && apiKey && apiKey === expected);
}

export async function authenticateRequest(
  authorizationHeader: string | null,
  apiKeyHeader: string | null
): Promise<JWTPayload | "system-api" | null> {
  if (validateApiKey(apiKeyHeader)) {
    return "system-api";
  }

  if (!authorizationHeader?.startsWith("Bearer ")) {
    return null;
  }

  return verifyToken(authorizationHeader.slice("Bearer ".length));
}
