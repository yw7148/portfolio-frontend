import type { NextRequest } from "next/server";
import { getAdminAuthConfig } from "@/lib/admin-auth";
import { startLogin } from "@youngwon/auth-client/server";

export function GET(request: NextRequest) {
  const config = getAdminAuthConfig();
  if (!config) return new Response("Administrator sign-in is unavailable.", { status: 503 });
  return startLogin(request, config, new URL("/oauth2/authorize", config.issuer), "openid");
}
