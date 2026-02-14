import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "카톡 말투 AI 분석기 | 내 채팅 스타일은?",
  description:
    "카카오톡 대화를 붙여넣으면 AI가 당신의 말투를 분석해드립니다. 츤데레형? 리액션장인형? 지금 바로 확인해보세요!",
  openGraph: {
    title: "카톡 말투 AI 분석기",
    description: "내 카톡 말투 유형은? AI가 분석해드립니다!",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "카톡 말투 AI 분석기",
    description: "내 카톡 말투 유형은? AI가 분석해드립니다!",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
