import type { NextRequest } from "next/server";
import { getUserAuthConfig } from "@/lib/user-auth";
import { authRedirect, clearSession } from "@youngwon/auth-client/server";

export function POST(request: NextRequest) {
  const config = getUserAuthConfig();
  if (!config) return new Response("User sign-in is unavailable.", { status: 503 });
  if (request.headers.get("origin") !== config.origin || request.headers.get("host")?.toLowerCase() !== config.host) {
    return new Response("Forbidden", { status: 403 });
  }

  const response = authRedirect(new URL(config.path, config.origin));
  clearSession(response, config);
  return response;
}
