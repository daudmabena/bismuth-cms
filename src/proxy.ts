import { NextRequest, NextResponse } from "next/server";
import { authenticateRequest } from "@/lib/auth-token";

export async function proxy(request: NextRequest) {
  const auth = await authenticateRequest(
    request.headers.get("authorization"),
    request.headers.get("x-bismuth-api-key")
  );

  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const requestHeaders = new Headers(request.headers);
  if (auth !== "system-api") {
    requestHeaders.set("x-bismuth-user-id", auth.userId);
    requestHeaders.set("x-bismuth-user-email", auth.email);
  } else {
    requestHeaders.set("x-bismuth-auth-type", "system-api");
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/api/v1/:siteSlug/:path*"],
};
