import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "李長弘 | 國一全端開發者個人網站",
  description:
    "嗨！我是李長弘（Chang-Hong Li），就讀國中一年級（第一次段考班排 1、校排 34），獨立開發「EatsPOS 智慧點餐系統」與「LINE 官方帳號即時推播工具」的全端創作者。",
  keywords: [
    "李長弘",
    "Chang-Hong Li",
    "國一全端開發者",
    "EatsPOS",
    "Next.js",
    "個人作品集",
  ],
  openGraph: {
    title: "李長弘 | 國一全端開發者個人網站",
    description:
      "第一次段考班排 1 / 校排 34 ・ EatsPOS 點餐系統與 LINE 官方帳號推播工具獨立開發者。",
    url: "https://你的專屬網址.vercel.app", // 記得換成你 Vercel 亮綠燈後的那串正式網址
    siteName: "李長弘 Chang-Hong Li 作品集",
    locale: "zh_TW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "李長弘 | 國一全端開發者個人網站",
    description:
      "第一次段考班排 1 / 校排 34 ・ EatsPOS 點餐系統與 LINE 官方帳號推播工具獨立開發者。",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#05050A] text-white">
        {children}
      </body>
    </html>
  );
}