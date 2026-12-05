import type { NextRequest } from "next/server";
import { exchangeUserCode, getUserAuthConfig } from "@/lib/user-auth";
import { completeLogin } from "@youngwon/auth-client/server";

export function GET(request: NextRequest) {
  const config = getUserAuthConfig();
  if (!config) return new Response("User sign-in is unavailable.", { status: 503 });
  return completeLogin(request, config, (code, flow) => exchangeUserCode(config, code, flow));
}
