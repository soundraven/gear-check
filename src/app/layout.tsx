import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';
import Link from 'next/link';
import Header from '@/components/Header';
import ProfileInitializer from '@/components/ProfileInitializer';

export const metadata: Metadata = {
  title: 'GearCheck',
  description: 'AI로 예측하는 내 바이크 소모품 교체 타이밍',
};

const pretendard = localFont({
  src: './fonts/pretendardVariable.woff2',
  display: 'swap',
  weight: '45 920',
  variable: '--font-pretendard',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className={`${pretendard.className} bg-gray-100 antialiased`}>
        {/* 유저 정보 로드용 클라이언트 컴포넌트 */}
        <ProfileInitializer></ProfileInitializer>
        <div className="mx-auto flex min-h-screen max-w-md flex-col bg-gray-50 shadow-sm">

          <Header></Header>

          <main className="flex-1 p-4">{children}</main>

          <nav className="sticky bottom-0 z-20 border-t border-gray-100 bg-white">
            <div className="flex items-center justify-around py-2">
              <Link
                href="/"
                className="text-brand-600 flex-1/4 flex flex-col items-center justify-center gap-1 text-xs font-medium"
              >
                <span className="text-xl">🏠</span>홈
              </Link>
              <Link
                href="/maintenance"
                className="hover:text-brand-600 flex-1/4 flex flex-col items-center gap-1 text-xs font-medium text-gray-500"
              >
                <span className="text-xl">🛠️</span>
                정비 목록
              </Link>
              <Link
                href="/ai-advice"
                className="hover:text-brand-600 flex-1/4 flex flex-col items-center gap-1 text-xs font-medium text-gray-500"
              >
                <span className="text-xl">🤖</span>
                AI 조언
              </Link>
              <Link
                href="/more"
                className="hover:text-brand-600 flex-1/4 flex flex-col items-center gap-1 text-xs font-medium text-gray-500"
              >
                <span className="text-xl">≡</span>
                더보기
              </Link>
            </div>
          </nav>
        </div>
      </body>
    </html>
  );
}
