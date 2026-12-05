import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminAuthConfig } from "@/lib/admin-auth";
import { readSession } from "@youngwon/auth-client/server";

export const metadata: Metadata = {
  title: "관리자",
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const config = getAdminAuthConfig();
  const { error } = await searchParams;
  const session = config &&
    readSession(config, (await cookies()).get(config.sessionCookie)?.value);
  if (config && !session && error !== "login") redirect("/admin/auth/login");

  return (
    <main lang="ko" className="mx-auto max-w-lg space-y-5 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">포트폴리오 관리자</h1>
      {session ? (
        <p className="text-muted-foreground">관리자 계정 {session.subject}으로 로그인했습니다.</p>
      ) : (
        <p role="alert" className="text-muted-foreground">
          {config ? "관리자 로그인에 실패했습니다." : "관리자 로그인을 사용할 수 없습니다."}
        </p>
      )}
      <div className="flex flex-wrap gap-5 text-sm font-medium">
        {config && !session && (
          <form action="/admin/auth/login">
            <button type="submit" className="cursor-pointer underline underline-offset-4">다시 로그인</button>
          </form>
        )}
        {config && !session && error === "login" ? (
          <a href={new URL("/logout", config.issuer).href} className="underline underline-offset-4">인증 서버에서 로그아웃 후 계정 전환</a>
        ) : null}
        <Link href="/ko" prefetch={false} className="underline underline-offset-4">포트폴리오로 돌아가기</Link>
      </div>
    </main>
  );
}
