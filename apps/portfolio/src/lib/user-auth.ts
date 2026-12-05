import "server-only";

import {
  configureLogin,
  exchangeServiceCode,
  type LoginFlow,
  type OidcSession,
} from "@youngwon/auth-client/server";

export type UserSession = OidcSession & { email: string };

export function getUserAuthConfig() {
  return configureLogin({
    origin: process.env.PORTFOLIO_USER_ORIGIN,
    issuer: process.env.AUTH_ISSUER_URI,
    clientId: process.env.AUTH_USER_CLIENT_ID,
    clientSecret: process.env.AUTH_USER_CLIENT_SECRET,
    audience: process.env.AUTH_API_AUDIENCE,
    secret: process.env.PORTFOLIO_USER_SESSION_SECRET,
    path: "/account",
    cookieId: "user",
  });
}

export async function exchangeUserCode(
  config: NonNullable<ReturnType<typeof getUserAuthConfig>>,
  code: string,
  flow: LoginFlow,
): Promise<UserSession> {
  const { identity, expiresAt } = await exchangeServiceCode(config, code, flow, "USER");
  if (identity.email_verified !== true || typeof identity.email !== "string" || !identity.email.trim()) {
    throw new Error("Verified user email required");
  }
  return {
    subject: identity.sub,
    email: identity.email,
    expiresAt,
  };
}
