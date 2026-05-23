import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Academy PoC",
  description: "회원 self-service 예약 PoC"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <div className="app-shell">
          <header className="topbar">
            <div className="brand">Academy PoC</div>
            <nav className="nav" aria-label="주요 메뉴">
              <Link href="/">홈</Link>
              <Link href="/signup">회원가입</Link>
              <Link href="/login">로그인</Link>
              <Link href="/practice-rooms">연습실</Link>
              <Link href="/lessons">수업 예약</Link>
              <Link href="/me">내 정보</Link>
            </nav>
          </header>
          <main className="container">{children}</main>
        </div>
      </body>
    </html>
  );
}
