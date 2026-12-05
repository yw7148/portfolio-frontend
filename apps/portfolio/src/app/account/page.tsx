import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { localeCookieName } from "@/i18n/routing";
import { getUserAuthConfig, type UserSession } from "@/lib/user-auth";
import { readSession } from "@youngwon/auth-client/server";

export const metadata: Metadata = {
  title: { absolute: "Account | Youngwon Kim" },
  robots: { index: false, follow: false },
};

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [cookieStore, { error }] = await Promise.all([cookies(), searchParams]);
  const config = getUserAuthConfig();
  const session = config && readSession<UserSession>(config, cookieStore.get(config.sessionCookie)?.value);
  const english = cookieStore.get(localeCookieName)?.value === "en";
  const copy = english ? {
    title: "Your account",
    signIn: "Sign in with Google",
    signOut: "Sign out",
    failed: "Google sign-in was unsuccessful. Try again.",
    unavailable: "Google sign-in is currently unavailable.",
    home: "Back to portfolio",
    switchAccount: "Sign out of the authentication server to switch accounts",
  } : {
    title: "내 계정",
    signIn: "Google로 로그인",
    signOut: "로그아웃",
    failed: "Google 로그인에 실패했습니다. 다시 시도해 주세요.",
    unavailable: "현재 Google 로그인을 사용할 수 없습니다.",
    home: "포트폴리오로 돌아가기",
    switchAccount: "다른 계정으로 전환하려면 인증 서버에서 로그아웃",
  };

  return (
    <main lang={english ? "en" : "ko"} className="mx-auto max-w-lg space-y-5 px-6 py-16 font-sans">
      <h1 className="text-2xl font-semibold tracking-tight">{copy.title}</h1>
      {session ? (
        <>
          <p className="text-muted-foreground break-all">{session.email}</p>
          <form action="/account/auth/logout" method="post">
            <button type="submit" className="cursor-pointer rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted">
              {copy.signOut}
            </button>
          </form>
        </>
      ) : config ? (
        <>
          {error === "login" ? <p role="alert" className="text-muted-foreground">{copy.failed}</p> : null}
          {error === "login" ? (
            <a href={new URL("/logout", config.issuer).href} className="text-sm underline underline-offset-4">{copy.switchAccount}</a>
          ) : null}
          <form action="/account/auth/login">
            <button type="submit" className="cursor-pointer rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted">
              {copy.signIn}
            </button>
          </form>
        </>
      ) : (
        <p className="text-muted-foreground">{copy.unavailable}</p>
      )}
      <Link href={english ? "/en" : "/ko"} prefetch={false} className="inline-block text-sm font-medium underline underline-offset-4">
        {copy.home}
      </Link>
    </main>
  );
}
