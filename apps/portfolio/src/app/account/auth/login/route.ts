import type { NextRequest } from "next/server";
import { getUserAuthConfig } from "@/lib/user-auth";
import { startLogin } from "@youngwon/auth-client/server";

export function GET(request: NextRequest) {
  const config = getUserAuthConfig();
  if (!config) return new Response("User sign-in is unavailable.", { status: 503 });
  return startLogin(request, config, new URL("/oauth2/authorize", config.issuer), "openid email");
}
