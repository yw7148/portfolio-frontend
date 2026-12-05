import "server-only";

import {
  configureLogin,
  exchangeServiceCode,
  type LoginFlow,
  type OidcSession,
} from "@youngwon/auth-client/server";

export function getAdminAuthConfig() {
  return configureLogin({
    origin: process.env.PORTFOLIO_ADMIN_ORIGIN,
    issuer: process.env.AUTH_ISSUER_URI,
    clientId: process.env.AUTH_CLIENT_ID,
    clientSecret: process.env.AUTH_CLIENT_SECRET,
    audience: process.env.AUTH_API_AUDIENCE,
    secret: process.env.PORTFOLIO_ADMIN_SESSION_SECRET,
    path: "/admin",
    cookieId: "admin",
  });
}

export async function exchangeAdminCode(
  config: NonNullable<ReturnType<typeof getAdminAuthConfig>>,
  code: string,
  flow: LoginFlow,
): Promise<OidcSession> {
  const { identity, expiresAt } = await exchangeServiceCode(config, code, flow, "ADMIN");
  return { subject: identity.sub, expiresAt };
}
